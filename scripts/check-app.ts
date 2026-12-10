// Quick checks of the app's own logic (app review 2026-12-10: the app had
// no automated checks at all). Pure functions only, no phone needed:
// answer grading, the pass mark, the 20-question cap, streak counting and
// the 20-question cap. Run before publishing an app update, with the type
// check and the synced-content check:
//
//   npx tsx scripts/check-app.ts
//   NODE_OPTIONS=--max-old-space-size=14000 npx tsc --noEmit -p tsconfig.app.json
//   npm run verify-content
//
// (Not an npm script on purpose: editing package.json changes the app's
// runtime fingerprint, which decides which store builds an update fits.)
import { gradeFreeText, lessonPassed, isWordOrderCorrect, editDistance, LESSON_PASS_PERCENT } from "../src/lib/grading";
import { capLesson, MAX_CORE_QUESTIONS } from "../src/lib/lessons/practiceCap";
import { addStudy, previousDay, streakFromDays, minutesOn } from "../src/lib/studyCredit";
import { LESSON_SOURCES } from "../src/lib/lessons/registry";
import type { WordOrderExercise } from "../src/lib/lessons/types";

let failed = 0;
let passed = 0;
function check(name: string, ok: boolean, detail = "") {
  if (ok) passed++;
  else {
    failed++;
    console.log(`FAIL  ${name}${detail ? `  (${detail})` : ""}`);
  }
}

// ---- grading ----
const es = { lang: "es" as const };
check("exact Spanish answer", gradeFreeText("Me llamo Lucía", ["Me llamo Lucía."], es).correct);
check("case and punctuation ignored", gradeFreeText("me llamo lucía", ["Me llamo Lucía."], es).correct);
check("missing accent accepted", gradeFreeText("Me llamo Lucia", ["Me llamo Lucía."], es).correct);
check("wrong word rejected", !gradeFreeText("Me llamo Pedro", ["Me llamo Lucía."], es).correct);
check("empty answer rejected", !gradeFreeText("", ["Hola"], es).correct);
check("pronoun optional when allowed", gradeFreeText("Yo estoy cansado", ["Estoy cansado."], { lang: "es", pronouns: true }).correct);
check("English contraction", gradeFreeText("I'm tired", ["I am tired."], { lang: "en" }).correct);
check("German ss for ß", gradeFreeText("Strasse", ["Straße"], { lang: "de" }).correct);
check("edit distance", editDistance("hola", "holla") === 1);

// ---- pass mark ----
check("pass mark is 70%", LESSON_PASS_PERCENT === 70, String(LESSON_PASS_PERCENT));
check("7 of 10 passes", lessonPassed(7, 10));
check("6 of 10 fails", !lessonPassed(6, 10));
check("no pass mark (first unit) always passes", lessonPassed(0, 16, 0) && lessonPassed(7, 16, 0));
check("no graded questions passes", lessonPassed(0, 0));

// ---- word order ----
const wo = { type: "word-order", prompt: "", words: ["Hola,", "me", "llamo", "Lucía."], answer: "Hola, me llamo Lucía." } as unknown as WordOrderExercise;
check("word order right", isWordOrderCorrect(["Hola,", "me", "llamo", "Lucía."], wo));
check("word order wrong", !isWordOrderCorrect(["me", "Hola,", "llamo", "Lucía."], wo));

// ---- 20-question cap on every bundled Spanish lesson ----
let lessons = 0;
for (const src of Object.values(LESSON_SOURCES)) {
  for (const lesson of src.lessons) {
    lessons++;
    const capped = capLesson(lesson);
    const core = capped.core.exercises?.length ?? 0;
    if (core > MAX_CORE_QUESTIONS) check(`cap ${lesson.slug}`, false, `${core} questions`);
  }
}
check("lessons found to cap", lessons > 100, String(lessons));

// ---- streaks ----
check("previous day across a month", previousDay("2026-12-01") === "2026-11-30");
check("previous day across a year", previousDay("2026-01-01") === "2025-12-31");
let days = addStudy({}, "2026-12-08", 10, true);
days = addStudy(days, "2026-12-09", 10, true);
days = addStudy(days, "2026-12-10", 4, true);
const st = streakFromDays(days, "2026-12-10");
check("3-day streak", st.current === 3 && st.studiedToday, JSON.stringify(st));
check("streak alive before studying today", streakFromDays(days, "2026-12-11").current === 3);
check("streak broken after a missed day", streakFromDays(days, "2026-12-12").current === 0);
check("minutes on a day", minutesOn(days, "2026-12-10") === 4);

// ---- the older Spanish course's outline (old-spanish/skeleton.json) ----
// The app carries only this outline (metro.config.js); after a content
// sync, run scripts/build-old-spanish-skeleton.ts so it matches again.
{
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const skeleton = require("../src/lib/lessons/old-spanish/skeleton.json") as Record<string, { slug: string }[]>;
  const keys = ["a1", "a2", "b1", "b2", "c1", "c2", "cosas-coloquiales"] as const;
  const off = keys.filter((k) => skeleton[k]?.map((l) => l.slug).join(" ") !== LESSON_SOURCES[k].lessons.map((l) => l.slug).join(" "));
  check("old Spanish outline matches the lessons", off.length === 0, off.length ? `rebuild for ${off.join(", ")}` : "");
}

console.log(`check-app: ${passed} passed, ${failed} failed`);
if (failed) process.exit(1);
