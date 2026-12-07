# دراسة مشروع كلمني (Kalimny)

ملف ملخص للمشروع، اتعمل عشان يتراجع فيه بدل ما يتقري الكود كل مرة.
آخر تحديث: 7 ديسمبر 2026. الـ commit الأخير: `e1463a8`.

---

## 1. فكرة المشروع

منصة تعليم لغات بالصوت. المتعلم المصري بيكلم مدرّس AI في مكالمة صوتية مباشرة
(Gemini Live)، والمدرّس بيتكلم بالعامية المصرية ويعلّم الإنجليزي / الفرنسي /
الإسباني / الألماني من خلال الحوار. فيه أفاتار 3D متولّد بالكود بالكامل
(Three.js / R3F) وبيتحرك مع الصوت.

- اللغات: en, fr, es, de
- المستويات: CEFR من A1 لحد C2
- كل جلسة = وحدة واحدة في المنهج، والتقدّم خطي
- الشخصيات: 8 (شخصيتين لكل لغة) + شخصية "مُقيّم" لتحديد المستوى

---

## 2. الهيكل

Monorepo بـ npm workspaces:

```
apps/web/            Next.js 16 (App Router) — التطبيق الأساسي
apps/mobile/         Flutter — قديم، مش جزء من النشر
packages/shared/     TypeScript خام (من غير build) — المنطق والمفاهيم المشتركة
supabase/migrations/ SQL + دوال SECURITY DEFINER
```

أوامر من جذر المشروع: `npm run dev` / `build` / `lint` / `typecheck` / `test`.
فحوصات المحتوى الثابت: `npm run check:syllabus --workspace=packages/shared` و`check:exam-content` و`check:unit-summaries`. الـ CI (`.github/workflows/ci.yml`) بيشغّلهم مع lint/typecheck/test على كل push وPR.

ملاحظة: `apps/web/AGENTS.md` بيقول إن الـ Next.js في المشروع نسخة فيها تغييرات
كسّارة، ولازم قبل أي كود جديد نقرا الأدلة في `node_modules/next/dist/docs/`.
الأدلة موجودة فعلاً (01-app, 02-pages, 03-architecture, 04-community).

---

## 3. الـ packages/shared (المنطق المشترك)

| الملف | وظيفته |
|---|---|
| `languages.ts` | اللغات الأربعة + مستويات CEFR + `getLanguage` |
| `lessons.ts` | **كل أرقام الاقتصاد**: 3 دروس تجربة × 15 دقيقة، اشتراك 250 دقيقة بـ 210 جنيه، مدد الدرس 15/30/50، تحدي 5 دقايق، الافتراضي 30، سقف 90 |
| `curriculum.ts` | وحدات A1–C2 (12 وحدة لكل مستوى تقريباً، C1/C2 أقل) + `getUnit` + `getUnitCount` + بيانات الـ onboarding (أهداف، اهتمامات، دقايق يومية) + `pickLevelByGoal` |
| `syllabus/` | المنهج المكتوب لكل لغة (مفردات وجمل وقواعد) — طبقة فوق الـ curriculum |
| `persona.ts` | الشخصيات الـ 8 + `buildSystemInstructions` (بيبني البرومبت الكامل) |
| `voice.ts` | عقد `VoiceProvider` + أحداث `VoiceEvent` الموحّدة + `LessonPlan` + ثوابت Gemini (الموديل `gemini-3.8-live`، معدلات PCM 16k/24k) |
| `scenarios.ts` | لم أدرسه بعد بالتفصيل |
| `exams.ts` و`exam-content/` | بنوك أسئلة ثابتة: 35 سؤال لكل وحدة (14 vocab / 10 grammar / 8 speaking / 3 listening)، والامتحان 10 أسئلة |
| `unit-summary/` و`unit-summaries/` | الملخص الأساسي لكل وحدة: overview + المهارات الأربعة، مولّد من السيلابس كبيانات ثابتة |
| `index.ts` | بيصدّر كل ده |

### طبقة المنهج (syllabus)
- `syllabus/types.ts`: نوع `SyllabusUnit` (id, level, sublevel, goal, coreGrammar, vocab, phrases, mustCover, canExplore...) + `toCurriculumUnit` اللي بيحوّله للشكل اللي البرومبت بيقراه.
- `syllabus/index.ts`: خريطة `SYLLABUS` فيها **اللغات الأربعة** en/fr/es/de و`getSyllabusUnits`. أي لغة/مستوى مش موجود بيرجع للـ spine المشترك في `curriculum.ts`.
- `syllabus/{en,fr,es,de}.ts`: منهج مكتوب يدوياً لكل لغة من A1 لـ C2 (244 وحدة: en 64، و60 لكل لغة من الباقي).
- `scripts/generate-unit-summaries.mjs`: بيولّد `unit-summaries/{lang}.ts` من المنهج — بيانات ثابتة، مفيش توليد وقت الجلسة.

---

## 4. تدفق الجلسة الصوتية (من أول الصفحة لآخرها)

1. **`/session?lang=en&level=A1&persona=en-layla`** (`app/session/page.tsx`)
   - بيتحقق من المستخدم وإنه خلّص الـ onboarding.
   - بيجيب الـ bootstrap (سياق الدرس + الرصيد) في RPC واحدة `get_session_bootstrap`.
   - لو المستوى في الرابط مختلف عن المحفوظ، بيحدّث الحساب.
   - **أولوية اختيار الشخصية:** الرابط ← المحفوظ ← الافتراضي. الاختيار الصريح بيتحفظ.
   - بيبني `LessonPlan` (الوحدة + الهدف + الاهتمامات + كلمات المراجعة).

2. **`POST /api/voice/token`** (`app/api/voice/token/route.ts`)
   - بيتأكد من الـ session.
   - `startLesson(minutes)` ← RPC ذرّية بتحجز الرصيد (تجربة أو اشتراك).
   - بيصدر توكن Gemini قصير العمر: `uses: 1`، وانتهاء = مدة الدرس + 5 دقايق.
   - لو إصدار التوكن فشل، بيعمل `voidLesson` عشان الطالب ما يتحسبش عليه.
   - المفتاح الأساسي `GEMINI_API_KEY` مش بيوصل للمتصفح أبداً.

3. **المتصفح** (`lib/voice/gemini-live-provider.ts`)
   - بيفتح WebSocket بالتوكن ويبعت `setup`: الموديل، الصوت (voiceName حسب الشخصية)، `systemInstruction` من `buildSystemInstructions`، ضغط السياق، resumption، transcription.
   - الميكروفون: `AudioWorklet` (`public/audio/pcm-capture-processor.js`) ← 16kHz PCM ← `realtimeInput`.
   - الصوت الراجع: binary frames ← `PcmPlayer` (24kHz).
   - لو الاتصال اتقطع: reconnect بـ backoff `[500ms, 1s, 2s, 4s, 8s]` باستخدام resumption handle.

4. **نهاية الدرس** (`api/voice/lesson/end/route.ts`)
   - بيبعت المدة الفعلية، والسيرفر بيعمل `endLesson` (خصم الدقايق الفعلية).
   - بعد الرد، في `after()` بيشغّل توليد الملخص (Gemini Flash).
   - الـ UI بيعمل polling على `api/voice/summary-status`.
   - التقدّم للوحدة الجاية **بالامتحان بس** (`/exam` + `api/exam` / `api/exam/submit`): 10 أسئلة من بنك 35 لكل وحدة.
   - كارت "جاهز" بعد الجلسة بيروح لـ `/unit-summary?session=...`: الملخص الأساسي (من السيلابس) فوق ملخص الجلسة الـ AI.

### طبقة الـ quota (`lib/lessons/quota.ts`)
- بتاعة `import "server-only"`.
- مفيش أي حساب رصيد في TypeScript، كله في الـ RPC: `get_lesson_account`، `start_lesson`، `end_lesson`، `void_lesson`.

---

## 5. الشخصيات والبرومبت (`persona.ts`)

- كل شخصية فيها: id، اسم، إيموجي، لغة، صوت Gemini، `style` (energy: calm/balanced/high، vibe، humorStyle، correctionStyle، catchphrases)، traits، accent، topics، tutorTalkRatio، maxCorrectionsPerTurn، humor.
- `buildSystemInstructions` بيكتب برومبت إنجليزي (لاستقرار الموديل) والمدرّس بيتكلم بالمصري. قواعد أساسية فيه:
  - ممنوع يقرا قوائم، ممنوع يسأل أكتر من سؤال، جمل قصيرة (1–3 جمل).
  - تصحيح واحد بالكتير في الرد.
  - ممنوع يهلوس كلام المتعلم في الصمت.
  - يرجّع الحوار للغة الهدف دايماً.
- الأدوار الصوتية: أسماء أصوات Gemini مختارة لكل شخصية (Sulafat, Achird, Algieba, Vindemiatrix, Laomedeia, Sadachbia, Orus, Zephyr).

---

## 6. قاعدة البيانات (Supabase)

| Migration | المحتوى |
|---|---|
| 0001 | جداول الدروس + الدوال الأولى |
| 0002 | حسابات الدروس + `get_lesson_account` + `grant_subscription` |
| 0003 | الاشتراكات والمنح |
| 0004 | إصلاح أعمدة ملتبسة في RPCs |
| 0005 | تفضيلات المستخدم + `get_lesson_plan_context` + `save_lesson_summary` |
| 0006 | حفظ الشخصية `save_persona` |
| 0007 | صلاحيات الجداول (تغيير Supabase في أكتوبر 2026) |
| 0008 | OTP البريد: `create_email_otp` و`consume_email_otp` |
| 0009 | الملخصات بصلاحيات service_role |
| 0010 | التقدّم لكل مستوى + `save_home_preferences` |
| 0011 | تحديد المستوى (placement) |
| 0012 | السماح بتحدي 5 دقايق في `start_lesson` |
| 0013 | الأداء: `get_session_recap_text` + `get_session_bootstrap` |
| 0014 | XP وستريك: `award_xp` + `get_leaderboard` + `get_my_rank` |
| 0015–0018 | إصلاح دوال المستخدم، امتحانات الدروس، تقييد التقدّم بالامتحان، وXP idempotency مع إعادة محاولات الامتحان |

**ملاحظة:** نفس اسم الدالة بيتكرر في أكتر من migration (زي `start_lesson` في 0001 و0002 و0004 و0012). الأحدث هو اللي شغال.

---

## 7. الأمان

- المفاتيح في `.env.local` وفي Vercel بس.
- كل endpoints الصوت بتتحقق من الـ session. صفحة الجلسة بتحوّل غير المسجّلين.
- التوكن `uses: 1` وقصير العمر.
- الـ OTP: hash (SHA-256) مش plaintext، TTL 10 دقايق، 5 محاولات. جدول `email_otps` مفيهوش policies وبيتوصل بالـ RPC بس.
- `awardXp` بيقفل الدقايق بين 1 و180 من السيرفر.
- `normalizeLessonMinutes` بيرفض أي مدة مش مسموحة من العميل.

---

## 8. الـ XP والتقدّم

- `lib/xp/actions.ts`: `awardXp(minutes)` بيستدعي RPC `award_xp` وبيعمل `updateTag` للكاش.
- `lib/xp/read.ts`: قراءة الـ XP. `leaderboard-actions.ts`: الليدر بورد.
- **التقدّم للوحدة الجاية بالامتحان فقط**: `SESSION_COMPLETE_RATIO = 0.6` بيحدد إن الجلسة "جاهزة" للامتحان، والنجاح في الامتحان (10 أسئلة من بنك 35) هو اللي بيحرّك مؤشر الوحدة.

---

## 9. الصفحات (`apps/web/src/app`)

- `page.tsx`: الرئيسية (اختيار اللغة والمستوى والشخصية)
- `session/`: الجلسة الصوتية
- `exam/` و`api/exam/` و`api/exam/submit/`: امتحان ما بعد الجلسة
- `unit-summary/`: الملخص الأساسي (من السيلابس) + ملخص الجلسة الـ AI
- `review/`: مراجعة الملخصات
- `(auth)/`: login، signup، verify (OTP)، onboarding، placement
- `(app)/`: flashcards، leaderboard، mistakes، profile، streak-alert
- `auth/callback`: OAuth callback
- `api/placement/evaluate`: تقييم تحديد المستوى

---

## 10. ملاحظات ومشاكل لاحظتها

1. **الامتحانات:** كل بنوك الوحدات (244) فيها إجابات speaking حقيقية من جمل الوحدة، والـ check بيضمن التفرد والتغطية.
2. **Next.js:** تمت الترقية من 16.4.2 إلى **16.5.0** (إصلاح تنبيه أمني) مع `experimental.agentUpgrade = "security"`؛ الـ `npm audit` نظيف (0 ثغرات).
3. **برومبت الشخصية:** فيه عنوانين متكررين تقريباً: `## Language rules` وبعده `## Language recognition (CRITICAL)`. ممكن ينضفوا.
4. **curriculum.ts:** فيه عنوان فيه "مastery" بحروف إنجليزية وسط عربي (C2-u06). تحسين شكلي بس.
5. **Next.js:** الـ AGENTS.md بيقول إن فيه breaking changes. أي كود Next جديد لازم يتراجع في `node_modules/next/dist/docs/` الأول.
6. **التحقق:** الـ shell على Windows بيشتغل PowerShell، فـ `head` و`echo a; b` مش شغالين. استخدم أوامر PowerShell أو أدوات الـ read/grep.

---

## 11. دراسة المكونات اللي اتتبقت

### 11.1 تنظيم الجلسة (`session-panel.tsx`)
- `SessionPanel` بيدير الدورة: idle → connecting → live → ended، مع refs (`sessionIdRef`, `startedAtRef`, `turnsRef`, `providerRef`, `micStopRef`...) عشان يتجنب stale closures.
- `commit(role, text, corrections)` بيضيف turn (بيدمج التكرار المتتالي)، بيبعث `kalimny:transcript` (بيستخدمه الـ placement)، وبيعلّق التصحيحات على آخر turn بتاع المتعلم.
- `handleEvent` بيترجم أحداث `VoiceEvent`: transcript → commit أو live buffer، `audio-out` → `PcmPlayer.enqueue`، `interrupted` → `player.interrupt`، `correction` → تصحيح، `turn-complete` → تفريغ البفرات.
- `settle()` بيعمل `POST /api/voice/lesson/end` بـ `keepalive`: بيحسب الدقايق الفعلية أو يلغي الحجز لو الصوت ما وصلش لحالة live؛ وبيصفّر الـ refs الأول عشان مايتكررش (pagehide + stop مع بعض).
- `stop()` بيقفل المايك والـ provider والـ player. كارت الملخص بيعمل polling على `/api/voice/summary-status` بـ backoff [1.2s..4s] بحد أقصى 14 محاولة.
- `start()` بينادي `getSessionRecap` (من آخر جلسة) و`/api/voice/token`، بيبني `LessonPlan` مع `## SCENARIO (ROLEPLAY)` و`## RECENT CONTEXT` (آخر 4 turns بحد 400 حرف)، ويشترك في أحداث الـ provider.
- كارت "جاهز" بيروح لـ `/exam?session=…` و`/unit-summary?session=…`؛ الامتحان 10 أسئلة و70% نجاح.

### 11.2 طبقة الصوت (`gemini-live-provider.ts` و`audio.ts`)
- `VoiceProvider` عقد: `connect / disconnect / sendAudio / sendText / on`. الموديل `gemini-3.8-live`، مدخل 16kHz ومخرج 24kHz، setup بـ `responseModalities:["AUDIO"]` و`temperature 0.6` وصوت من الشخصية و`slidingWindow` لضغط السياق وtranscription عربية + لغة الهدف.
- إعادة اتصال بـ backoff [500ms..8s] باستخدام `resumptionHandle`؛ الأحداث موحّدة: status/transcript/audio-out/interrupted/turn-complete/correction/usage/error.
- `usage` و`correction` معرّفين في العقد لكن الـ provider مش بيطلعهم (الـ `usageMetadata` مش بيتقرا، وGemini مش بيبعث `correction`) — limitations موثّقة في README.
- `startMicCapture`: `getUserMedia` mono + AudioWorklet (`pcm-capture`) **مش متوصل بـ destination** عشان مايجيش صدى؛ تحويل Float32 إلى Int16.
- `PcmPlayer`: AudioContext 24kHz → Analyser (fft 256) → destination؛ `enqueue` بجدولة متسلسلة، `interrupt` بيوقف المصادر، و`getLevel` = RMS×4.5 (مع envelope صناعي لو الصوت مش بيوصل للـ analyser) — وده بيغذّي حركة الأفاتار.

### 11.3 الأفاتار 3D (`components/session/avatar/*`)
- `avatar.tsx` بيعمل dynamic import (ssr:false) مع Orb كـ skeleton؛ `avatar-scene.tsx` R3F Canvas بكاميرا وإضاءة ثابتة.
- `character.tsx` **مفيش GLTF ولا morph targets ولا skinning** — كل الشكل primitives (capsules/spheres/torus) من `persona-look.ts` (٨ لوكات للشخصيات).
- `useFrame` بيدمج `getLevel()` مع حركة الفم، الرمش كل 2.4–5.6s، إيماءات الكلام، `waveKey` (تحية 2.6s)، `cheerKey` (فرحة 1.5s)، والـ mood (happy/excited/thinking/listening/neutral) اللي بيحسبه `session-panel` من حالة الجلسة وكلام المدرّس. `AvatarProbe` للتشخيص بس (`?debug=1`).

### 11.4 الملخص والـ preferences
- `lib/lessons/summary.ts` (server-only): `gemini-3.8-flash`، ترانسكريبت لحد 16k حرف، برومبت بيفضّل 5–12 كلمة / 3–6 عبارات / 1–3 قواعد بصيغة JSON صارمة + محاولة إصلاح واحدة. `generateAndSaveSummary()` بيشتغل جوّه `after()` بـ service_role، وبيحرّك الوحدة بس لو الوقت كامل ومفيش بنك امتحان (`advance = timeComplete && !hasExamBank`).
- الجدول `lesson_summaries` RLS select-own والكتابة عبر RPC service_role فقط؛ العميل بيعمل polling على `/api/voice/summary-status`.
- `lib/preferences.ts` (server-only): `getUserPreferences`، `getLessonPlanContext` (RPC)، و`getSessionBootstrap` (RPC واحدة للسياق + الرصيد). `recapWords` = أول 3 كلمات من آخر ملخص بنفس اللغة؛ الكتابة عبر `save_home_preferences` و`save_user_preferences` (zod validation).

### 11.5 صفحات `(app)` والـ scenarios
- `/flashcards`: server action بيقرأ `lesson_summaries` (words/phrases) ويعمل dedup case-insensitive، أول 50 كارت؛ التقليب محلي من غير حفظ.
- `/mistakes`: 3 أقسام (كلمات/عبارات/قواعد) من نفس الجدول مع dedup، وروابط لـ `/flashcards` و`/review`.
- `/leaderboard`: RPC `get_leaderboard(p_limit=10)` + `get_my_rank()` لو المستخدم بره العشرة؛ ميداليات للثلاثة الأوائل وصفّه مخصصة للمستخدم.
- `/profile`: 4 كروت (XP/ستريك/جلسات/دقايق) من `getXpFull()` — مش موجود في الـ header (بالـ URL بس).
- `streak-alert.tsx` على الرئيسية: 4 حالات حسب `last_session_date` والستريك. `session/recap-actions.ts`: RPC `get_session_recap_text` (آخر جلستين، 5 كلمات/3 عبارات لكل واحدة).
- `scenarios.ts`: 6 سيناريوهات (restaurant/airport/interview/introduction/shopping/taxi)؛ الاختيار query param `&scenario=` من `start-panel`، وبيتحقن كـ `## SCENARIO (ROLEPLAY)` في الـ lessonPlan — مش محفوظ في DB.

### لسه ما ادرسش
- `apps/mobile` (Flutter، قديم).
- محتوى `en.ts` و`fr.ts` و`de.ts` و`es.ts` في السيلابس بالتفصيل (اتدرس الهيكل العام، مش كل وحدة على حدة).

---

## 12. ملخّصات مراجعة السيلابس (ديوان الدروس)

### 11.6 مراجعة المحتوى السيلابسي الوحدة-ب-وحدة
- خضعت ٤ سيلابس (en/fr/es/de) للمراجعة اللغوية الوحدة-ب-وحدة + تحليل برمجي ضوابط (PHRASE-WC/DUP-PHRASE/NO-*/MOJIBAKE).
- النتائج: ٣٥ ملاحظة هيكلية (غالبها جمل قصيرة في A1)، وتكرار جمل مرتين في en.
- أبرز ملاحظات المراجعة: أخطاء ترجمة، أخطاء عربية مكسّرة/غلط المعنى، placeholders، قواعد خاطئة، أخطاء اسمية.

### 12.1 ملخص الإصلاحات السابقة (commit `ccf9cb9`)
- **en**: umbrella→مظلة، coat→معطف، shoes→أحذية، placeholder جمل (a1-u12)، conditionalات خاطئة (c1u06/c2u02)، vocab/عربية B1.
- **fr**: le déjeuner→الغداء، اتجاهات، جملة انتقال مكسّرة، typos `quantifieurs`→`quantificateurs`، جملة القاهرة.
- **es**: adjetivos `chaud`→`caliente`, جملة السينما، `fallamos`→`fracasamos` (معنى مقلوب), جملة الصحة.
- **de**: Mittagessen/Mantel/Schuhe، اتجاهات، Zukunft، `Aurede`→`Außerdem`, `Plusquamperfekt`, Das Erbe, Zuhören, Zunächst.
- **exam-content**: تزامن `covers`/answers مع السيلابس المُصلحة + إعادة فحص (✅ `check:exam-content` passed).

### 12.2 حالة المرحلة الحالية
- الفحوصات: `check:exam-content` / `check:syllabus` / `check:unit-summaries` / typecheck / lint / test / build — كلها خضيت ✅
- CI بعد commit `ccf9cb9`: **أخضر** ✅ (`47840250662`)
- تعديلات إضافية: `d2fe77b` (typos fr/de + عنوان en-b1-u10) · `8c9f1ee` (جمل إسبانية smoking/start-over) · `6cad95a` (اتجاهات/جمل).
- CI الأخير: ✅ `47919713632` (commit `8036dc6`).
- الـ working tree فيها ملف محلي غير مكوم (`packages/shared/src/syllabus/STUDY.md`) — مفيد للتدقيق السابق.

### 12.3 اكتمال مرحلة مراجعة السيلابس
- تمت مراجعة + إصلاح P0 + sync exam-content لكل اللغات الأربعة (en/fr/es/de).
- الباقي من ملاحظات P1/P2 (تكرارات، تنوع مستويات، قواعد متبقية) مسجّلين في الـ backlog.
- الفحوصات والـ CI كلها خضيت بعد آخر commit (84135b) ✅
