import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

/**
 * فحص سلامة ملخصات الوحدات الثابتة (src/unit-summaries).
 *
 * بيتأكد إن كل وحدة في السيلابس ليها ملخص، وإن الملخص فيه overview
 * والمهارات الأربعة (قراءة/كتابة/استماع/تحدث) بistine تعليمات ونموذج إجابة.
 *
 * التشغيل: npm run check:unit-summaries --workspace=packages/shared
 */

const here = path.dirname(fileURLToPath(import.meta.url));
const packageRoot = path.resolve(here, "..");
const require = createRequire(import.meta.url);
const tsc = path.join(
  path.dirname(require.resolve("typescript/lib/typescript.js")),
  "..",
  "bin",
  "tsc",
);

const failures = [];
const check = (condition, message) => {
  if (!condition) failures.push(message);
};
const nonEmpty = (value) => typeof value === "string" && value.trim().length > 0;

const outDir = mkdtempSync(path.join(tmpdir(), "kalimny-unit-summaries-"));
try {
  execFileSync(
    process.execPath,
    [
      tsc,
      "--module", "commonjs",
      "--moduleResolution", "node",
      "--target", "es2022",
      "--skipLibCheck",
      "--outDir", outDir,
      path.join(packageRoot, "src", "index.ts"),
    ],
    { stdio: "inherit" },
  );

  const { UNIT_SUMMARY_EN, UNIT_SUMMARY_FR, UNIT_SUMMARY_ES, UNIT_SUMMARY_DE } =
    require(path.join(outDir, "index.js"));

  const LANGS = ["en", "fr", "es", "de"];
  const SYLLABUS_EXPORT = { en: "EN_SYLLABUS", fr: "FR_SYLLABUS", es: "ES_SYLLABUS", de: "DE_SYLLABUS" };
  const SUMMARIES = {
    en: UNIT_SUMMARY_EN,
    fr: UNIT_SUMMARY_FR,
    es: UNIT_SUMMARY_ES,
    de: UNIT_SUMMARY_DE,
  };

  for (const lang of LANGS) {
    const syllabusMod = require(path.join(outDir, "syllabus", lang + ".js"));
    const syllabusByLevel = syllabusMod[SYLLABUS_EXPORT[lang]];
    const summaries = SUMMARIES[lang];

    const unitIds = new Set();
    for (const units of Object.values(syllabusByLevel || {})) {
      for (const unit of units) unitIds.add(unit.id);
    }
    const summaryIds = new Set(Object.keys(summaries || {}));
    for (const id of unitIds) {
      check(summaryIds.has(id), `${lang}/${id}: missing unit summary`);
    }
    for (const id of summaryIds) {
      check(unitIds.has(id), `${lang}/${id}: summary id not found in syllabus`);
    }

    for (const [id, summary] of Object.entries(summaries || {})) {
      const at = `${lang}/${id}`;
      check(nonEmpty(summary?.overview) && summary.overview.trim().length >= 40, `${at}: overview is missing or too short`);
      const skills = summary?.skills;
      check(Boolean(skills), `${at}: skills are missing`);
      if (!skills) continue;
      for (const kind of ["reading", "writing", "listening", "speaking"]) {
        const skill = skills[kind];
        check(Boolean(skill), `${at}: skill ${kind} is missing`);
        if (!skill) continue;
        for (const field of ["instruction", "prompt", "modelAnswer"]) {
          check(nonEmpty(skill[field]), `${at}: skill ${kind} has empty ${field}`);
        }
      }
    }
  }
} finally {
  rmSync(outDir, { recursive: true, force: true });
}

if (failures.length > 0) {
  console.error(`\nUnit summaries check failed (${failures.length}):`);
  for (const failure of failures) console.error(` - ${failure}`);
  process.exit(1);
}

console.log("Unit summaries check passed.");
