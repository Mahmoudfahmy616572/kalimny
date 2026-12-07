// يولّد ملفات unit-summaries/{en,fr,es,de}.ts من بيانات الـ syllabus.
//
// كل محتوى أجنبي في المهارات مأخوذ مباشرة من جمل/مفردات الـ syllabus
// (صحيحة لغوياً أصلاً)، والـ overview بالعربي بيتجمّع من عنوان الوحدة
// وقواعدها ومحاورها. النتيجة بيانات ثابتة — من غير أي توليد وقت الجلسة.
//
// تشغيل: node --experimental-strip-types scripts/generate-unit-summaries.mjs

import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

import { EN_SYLLABUS } from "../src/syllabus/en.ts";
import { FR_SYLLABUS } from "../src/syllabus/fr.ts";
import { ES_SYLLABUS } from "../src/syllabus/es.ts";
import { DE_SYLLABUS } from "../src/syllabus/de.ts";

const SYLLABI = {
  en: EN_SYLLABUS,
  fr: FR_SYLLABUS,
  es: ES_SYLLABUS,
  de: DE_SYLLABUS,
};

const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];

function buildOverview(u) {
  const grammar = (u.coreGrammar || []).join("؛ ");
  const themes = (u.vocabThemes || []).join("، ");
  const picked = (u.phrases || []).slice(0, 3);
  const phrases = picked.map((p) => `«${p.text}»`).join(" و");
  return (
    `في وحدة «${u.titleAr}» (${u.titleNatural ?? ""})، الهدف إنك ${u.goal ?? ""} ` +
    `غطّينا القواعد الأساسية: ${grammar}. ` +
    `وركّزنا على المفردات في محاور: ${themes}. ` +
    `ومن الجمل اللي اتدربنا عليها ${phrases}. ` +
    `ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.`
  );
}

/** يختار عناصر من الوحدة (بالتناوب لو العدد قليل) عشان المحتوى يفضل من السيلابس. */
function pick(items, start, count) {
  const out = [];
  if (!items.length) return out;
  for (let i = start; out.length < count && i < start + items.length; i++) {
    const item = items[i % items.length];
    if (!out.includes(item)) out.push(item);
  }
  return out;
}

function buildSkills(u) {
  const phrases = u.phrases || [];
  const vocab = u.vocab || [];
  const theme = (u.vocabThemes || [])[0] ?? "الموضوع";
  const grammarPoint = (u.coreGrammar || [])[0] ?? "قواعد الوحدة";

  // قراءة: نص مكوّن من جمل الوحدة + معناه بالعربي للمراجعة الذاتية.
  const readingPhrases = pick(phrases, 0, 3);
  // كتابة: ثلاث جمل نموذجية بنفس قاعدة الوحدة.
  const writingPhrases = pick(phrases, 0, 3);
  // استماع: مفردات الوحدة (الكلمة + معناها).
  const listeningWords = pick(vocab, 0, 3);
  // تحدث: جمل تانية من الوحدة للتدريب على النطق.
  const speakingPhrases = pick(phrases, 2, 3);

  const texts = (items) => items.map((p) => p.text).join(" ");
  const meanings = (items) => items.map((p) => p.ar).join(" / ");
  const words = (items) => items.map((v) => v.term).join("، ");
  const wordMeanings = (items) => items.map((v) => v.ar).join(" / ");

  return {
    reading: {
      instruction: "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
      prompt: texts(readingPhrases),
      modelAnswer: meanings(readingPhrases),
    },
    writing: {
      instruction: `اكتب ٣ جمل قصيرة عن «${theme}» باستخدام: ${grammarPoint}.`,
      prompt: texts(writingPhrases),
      modelAnswer: meanings(writingPhrases),
    },
    listening: {
      instruction: "اسمع الكلمات وقل معناها بالعربي:",
      prompt: words(listeningWords),
      modelAnswer: wordMeanings(listeningWords),
    },
    speaking: {
      instruction: "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
      prompt: texts(speakingPhrases),
      modelAnswer: meanings(speakingPhrases),
    },
  };
}

function buildMap(language) {
  const levels = SYLLABI[language] || {};
  const map = {};
  for (const level of LEVELS) {
    const units = levels[level] || [];
    for (const u of units) {
      if (!u || !u.id) continue;
      map[u.id] = {
        unitId: u.id,
        overview: buildOverview(u),
        skills: buildSkills(u),
      };
    }
  }
  return map;
}

function serialize(map) {
  return JSON.stringify(map, null, 2);
}

const HEADER = `// مولّد تلقائياً من الـ syllabus (scripts/generate-unit-summaries.mjs).
// المحتوى الأجنبي كله مأخوذ من جمل/مفردات الـ syllabus الصحيحة؛
// والـ overview بالعربي مبني من عنوان وقواعد ومحاور الوحدة. بيانات ثابتة.
import type { UnitHandAuthored } from "../unit-summary/types";

`;

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = resolve(__dirname, "..", "src", "unit-summaries");

const FILES = {
  en: "UNIT_SUMMARY_EN",
  fr: "UNIT_SUMMARY_FR",
  es: "UNIT_SUMMARY_ES",
  de: "UNIT_SUMMARY_DE",
};

for (const [language, varName] of Object.entries(FILES)) {
  const map = buildMap(language);
  const content = `${HEADER}export const ${varName}: Record<string, UnitHandAuthored> = ${serialize(map)};
`;
  const outPath = resolve(OUT_DIR, `${language}.ts`);
  writeFileSync(outPath, content, "utf8");
  console.log(`${language}: ${Object.keys(map).length} وحدة ← ${outPath}`);
}
