// Central lookup across the lesson tracks the app carries inside it: the
// earlier Japanese beta's modules and the Chinese beta's. So screens
// (LessonRunner, Review) work for any of them without knowing which one a
// given slug belongs to.
//
// The Spanish course is not here: it is downloaded (lessons/newCourse.ts,
// looked up through lessons/newCourseLessons.ts), as are French, German,
// Portuguese, Korean, Italian and the rebuilt Japanese, Chinese and English
// courses (lessons/lazyLevels.ts). The older Spanish course that used to be
// listed here (A1-C2 and Cosas Coloquiales) was removed on 2026-12-13.
import type { Lesson } from "./types";
import { JA_ALPHABETS_LESSONS } from "./ja-alphabets";
import { JA_A1_LESSONS } from "./ja-a1";
import { JA_A2_LESSONS } from "./ja-a2";
import { JA_B1_LESSONS } from "./ja-b1";
import { JA_B2_LESSONS } from "./ja-b2";
import { JA_C1_LESSONS } from "./ja-c1";
import { JA_C2_LESSONS } from "./ja-c2";
import { ZH_MODULES } from "./zh";
import type { CanDoStatement } from "../curriculum/assess";

export type LessonModuleKey =
  | "ja-alphabets"
  | "ja-a1"
  | "ja-a2"
  | "ja-b1"
  | "ja-b2"
  | "ja-c1"
  | "ja-c2"
  | "zh-pinyin"
  | "zh-a1"
  | "zh-a2"
  | "zh-b1"
  | "zh-b2"
  | "zh-c1"
  | "zh-c2";

export type LessonSource = {
  moduleKey: LessonModuleKey;
  // The `deepend-${levelPath}-*` storage namespace for completion/review
  // tracking (lessons/completion.ts, lessons/review.ts) -- same string as
  // moduleKey today, kept as its own field since that's an implementation
  // detail LessonRunner/Review shouldn't need to know is the same thing.
  levelPath: string;
  title: string;
  lessons: Lesson[];
  // The track's units, if it has them (the Chinese beta's assembled units,
  // see lessons/zh/index.ts).
  units?: ModuleUnit[];
  // Can-do statements linked to concepts (curriculum-engine courses).
  canDo?: CanDoStatement[];
};

/** A unit as the lesson list shows it, whichever track it comes from. */
export type ModuleUnit = {
  id: string;
  label: string;
  description: string;
  required: Lesson[];
  optional: Lesson[];
  /** Whether the unit offers a "Test out" quiz (the UnitTest screen). */
  testOut: boolean;
};

function zhSource(moduleKey: "zh-pinyin" | "zh-a1" | "zh-a2" | "zh-b1" | "zh-b2" | "zh-c1" | "zh-c2", path: string, title: string): LessonSource {
  const mod = ZH_MODULES.find((m) => m.path === path);
  if (!mod) throw new Error(`no Chinese module "${path}"`);
  const bySlug = new Map(mod.lessons.map((l) => [l.slug, l]));
  const pick = (slugs: string[]) => slugs.map((s) => bySlug.get(s)).filter((l): l is Lesson => !!l);
  return {
    moduleKey,
    levelPath: moduleKey,
    title,
    lessons: mod.lessons,
    canDo: mod.canDo,
    units: mod.units.map((u) => ({
      id: u.id,
      label: u.label,
      description: u.description,
      required: pick(u.requiredSlugs),
      optional: pick(u.optionalSlugs),
      testOut: true,
    })),
  };
}

export const LESSON_SOURCES: Record<LessonModuleKey, LessonSource> = {
  "ja-alphabets": {
    moduleKey: "ja-alphabets",
    levelPath: "ja-alphabets",
    title: "Hiragana & Katakana",
    lessons: JA_ALPHABETS_LESSONS,
  },
  "ja-a1": { moduleKey: "ja-a1", levelPath: "ja-a1", title: "Japanese · Foundations", lessons: JA_A1_LESSONS },
  "ja-a2": { moduleKey: "ja-a2", levelPath: "ja-a2", title: "Japanese · Building Fluency", lessons: JA_A2_LESSONS },
  "ja-b1": { moduleKey: "ja-b1", levelPath: "ja-b1", title: "Japanese · Independent Use", lessons: JA_B1_LESSONS },
  "ja-b2": { moduleKey: "ja-b2", levelPath: "ja-b2", title: "Japanese · Upper Intermediate", lessons: JA_B2_LESSONS },
  "ja-c1": { moduleKey: "ja-c1", levelPath: "ja-c1", title: "Japanese · Advanced", lessons: JA_C1_LESSONS },
  "ja-c2": { moduleKey: "ja-c2", levelPath: "ja-c2", title: "Japanese · Mastery", lessons: JA_C2_LESSONS },
  // The Chinese (Mandarin) beta -- see lessons/zh (synced from the website).
  "zh-pinyin": zhSource("zh-pinyin", "pinyin", "Chinese · Pinyin & Tones"),
  "zh-a1": zhSource("zh-a1", "a1", "Chinese · Foundations"),
  "zh-a2": zhSource("zh-a2", "a2", "Chinese · Everyday Chinese"),
  "zh-b1": zhSource("zh-b1", "b1", "Chinese · Independent Chinese"),
  "zh-b2": zhSource("zh-b2", "b2", "Chinese · Upper-Intermediate Chinese"),
  "zh-c1": zhSource("zh-c1", "c1", "Chinese · Advanced Chinese"),
  "zh-c2": zhSource("zh-c2", "c2", "Chinese · Proficient Chinese"),
};

export const ALL_LEVEL_PATHS: LessonModuleKey[] = [
  "ja-alphabets",
  "ja-a1",
  "ja-a2",
  "ja-b1",
  "ja-b2",
  "ja-c1",
  "ja-c2",
  "zh-pinyin",
  "zh-a1",
  "zh-a2",
  "zh-b1",
  "zh-b2",
  "zh-c1",
  "zh-c2",
];

/** True for a key of LESSON_SOURCES (a saved link may still carry one of
 * the removed Spanish keys, "a1" ... "cosas-coloquiales"). */
export function isLessonModuleKey(key: string | null | undefined): key is LessonModuleKey {
  return !!key && Object.prototype.hasOwnProperty.call(LESSON_SOURCES, key);
}

/** Which module a lesson belongs to, from its own `level` field -- lets a
 * caller that only has a Lesson object (not the moduleKey it came from,
 * e.g. after a review-list lookup) still find its levelPath. Undefined for
 * a lesson that isn't one of the tracks here (a Spanish lesson). */
export function moduleKeyForLesson(lesson: Lesson): LessonModuleKey | undefined {
  switch (lesson.level) {
    case "JA-Alphabets":
      return "ja-alphabets";
    case "JA-A1":
      return "ja-a1";
    case "JA-A2":
      return "ja-a2";
    case "JA-B1":
      return "ja-b1";
    case "JA-B2":
      return "ja-b2";
    case "JA-C1":
      return "ja-c1";
    case "JA-C2":
      return "ja-c2";
    case "ZH-Pinyin":
      return "zh-pinyin";
    case "ZH-A1":
      return "zh-a1";
    case "ZH-A2":
      return "zh-a2";
    case "ZH-B1":
      return "zh-b1";
    case "ZH-B2":
      return "zh-b2";
    case "ZH-C1":
      return "zh-c1";
    case "ZH-C2":
      return "zh-c2";
    default:
      return undefined;
  }
}

/** The levelPath a lesson of these tracks keeps its progress under. */
export function levelPathForLesson(lesson: Lesson): string | undefined {
  const key = moduleKeyForLesson(lesson);
  return key ? LESSON_SOURCES[key].levelPath : undefined;
}

/** Searches every track here for a lesson by slug -- slugs are unique
 * across them, so the caller never needs to know which track a slug came
 * from (LessonRunner, Review). A Spanish lesson is not found here: see
 * lessons/newCourseLessons.ts. */
export function findLessonBySlug(slug: string): Lesson | undefined {
  for (const key of ALL_LEVEL_PATHS) {
    const found = LESSON_SOURCES[key].lessons.find((l) => l.slug === slug);
    if (found) return found;
  }
  return undefined;
}

/** True for a lesson from the Spanish course (not the Japanese, Chinese,
 * French, German, Portuguese, Korean or Italian) -- gates Spanish-only features like vosotros handling
 * and listen-first. */
export function isSpanishLessonLevel(level: string): boolean {
  return (
    !level.startsWith("JA") && !level.startsWith("ZH") && !level.startsWith("FR-") && !level.startsWith("DE-") && !level.startsWith("PT-") &&
    !level.startsWith("KO-") && !level.startsWith("IT-")
  );
}
