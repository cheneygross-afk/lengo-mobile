// Synced from cheneygross-afk/lengo:src/lib/lessons/ko-units.ts by scripts/sync-content.mjs -- edit it there, not here.
import type { Lesson, WriteExercise } from "./types";
import type { UnitOutline } from "./units";
import { buildKoreanUnitReview, type KoreanLevelCode } from "./ko-unit-reviews";
import { american, finishKoreanLesson } from "./ko/finish";

// Shared plumbing for the Korean course levels (see ko-course.ts), the same
// as the Portuguese course's pt-units.ts: a level is a list of units, each
// built from its own files (ko-<level>-u<NN>.ts: the main lessons and the
// review's writing task; ko-<level>-u<NN>-extra.ts: optional Extra
// Practice). A unit runs: its main lessons, its generated review
// (ko-unit-reviews.ts), then its extra practice, folded away on the level
// page. Lessons are numbered in course order across the whole level.
// Authoring conventions: docs/korean-course/authoring.md.

export type KoreanUnitDef = {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
  extra?: Lesson[];
  writing?: WriteExercise;
};

export type KoreanLevelContent = { lessons: Lesson[]; units: UnitOutline[] };

export function buildKoreanLevel(levelCode: KoreanLevelCode, defs: KoreanUnitDef[]): KoreanLevelContent {
  const levelPath = `ko/${levelCode.toLowerCase()}`;
  const built = defs
    .filter((u) => u.lessons.length > 0)
    .map((u, i) => {
      const main = u.lessons.filter((l) => !l.optional);
      const review = buildKoreanUnitReview(levelCode, { number: i + 1, title: u.title, lessons: main }, u.writing);
      const extra = [...u.lessons.filter((l) => l.optional), ...(u.extra ?? [])].map((l) => ({ ...l, optional: true }));
      return { def: u, number: i + 1, lessons: [...main, ...(review ? [review] : []), ...extra] };
    });
  // The served frame (ko/finish.ts): goals, heard and said items, warm-ups,
  // American English. Warm-ups draw on the level's earlier units.
  const prior: Lesson[][] = [];
  for (const u of built) {
    u.lessons = u.lessons.map((l) => finishKoreanLesson(l, u.def.title, u.number, prior));
    prior.push(u.lessons.filter((l) => !l.unitReview));
  }
  const lessons = built.flatMap((u) => u.lessons).map((lesson, i) => ({ ...lesson, number: i + 1 }));
  const units: UnitOutline[] = built.map(({ def, number, lessons: unitLessons }) => ({
    id: `ko-${levelCode.toLowerCase()}-${def.id}`,
    // UnitLevelPath only lists the Spanish levels; LessonList never reads
    // this field (it takes levelPath as its own prop).
    levelPath: levelPath as unknown as UnitOutline["levelPath"],
    number,
    label: `Unit ${number} · ${american(def.title)}`,
    title: american(def.title),
    description: american(def.description),
    requiredSlugs: unitLessons.filter((l) => !l.optional).map((l) => l.slug),
    optionalSlugs: unitLessons.filter((l) => l.optional).map((l) => l.slug),
  }));
  return { lessons, units };
}
