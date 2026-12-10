// Writes src/lib/lessons/old-spanish/skeleton.json: every lesson of the
// older Spanish course (A1-C2 + Cosas Coloquiales) WITHOUT its teaching
// sections and questions. The app's JavaScript carries only this list
// (about 1 MB instead of about 27 MB): metro.config.js points the
// lesson files' imports at old-spanish/*.ts, and old-spanish/load.ts
// fills a lesson's sections and questions in from the website's copy
// (lengo scripts/build-app-spanish.ts) when a screen needs them.
//
// Run after syncing the Spanish lesson files from the website:
//   npx -y tsx@4 scripts/build-old-spanish-skeleton.ts
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { A1_LESSONS } from "../src/lib/lessons/a1";
import { A2_LESSONS } from "../src/lib/lessons/a2";
import { B1_LESSONS } from "../src/lib/lessons/b1";
import { B2_LESSONS } from "../src/lib/lessons/b2";
import { C1_LESSONS } from "../src/lib/lessons/c1";
import { C2_LESSONS } from "../src/lib/lessons/c2";
import { COSAS_COLOQUIALES_LESSONS } from "../src/lib/lessons/c1c2-cosas-coloquiales";
import type { Lesson } from "../src/lib/lessons/types";

const levels: Record<string, Lesson[]> = {
  a1: A1_LESSONS,
  a2: A2_LESSONS,
  b1: B1_LESSONS,
  b2: B2_LESSONS,
  c1: C1_LESSONS,
  c2: C2_LESSONS,
  "cosas-coloquiales": COSAS_COLOQUIALES_LESSONS,
};
const out = Object.fromEntries(
  Object.entries(levels).map(([lp, lessons]) => [lp, lessons.map(({ sections: _s, exercises: _e, ...rest }) => rest)])
);
const file = join(__dirname, "..", "src", "lib", "lessons", "old-spanish", "skeleton.json");
writeFileSync(file, JSON.stringify(out) + "\n");
console.log(`wrote ${file}: ${Object.values(out).reduce((n, l) => n + l.length, 0)} lessons`);
