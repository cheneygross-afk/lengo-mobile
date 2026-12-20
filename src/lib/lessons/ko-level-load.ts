// Synced from cheneygross-afk/lengo:src/lib/lessons/ko-level-load.ts by scripts/sync-content.mjs -- edit it there, not here.
import type { Lesson } from "./types";
import type { UnitOutline } from "./units";

// One Korean level for its lesson page (/lessons/ko/<level>/<slug>), loaded
// alone. ko-course.ts imports every level at once, and building a level
// runs the served frame over each of its lessons (ko/finish.ts: goals,
// heard and spoken questions, warm-ups, American spelling), so loading the
// whole course took about 30 seconds of CPU. The lesson page is rendered
// on request (it reads the visitor's plan), so every cold start of the
// server function paid that before answering and ran into Netlify's
// 30-second limit: the lesson pages never loaded (2026-12-14). A lesson
// needs its own level only, so the page imports just that one. Pages that
// list the whole course (the course home, the level pages) are built
// ahead of time and keep using ko-course.ts.

/** Each level's name by its URL segment; the colloquial module's comes with its content (colloquial/ko.ts). */
export const KO_LEVEL_NAMES = {
  a1: "Beginner",
  a2: "Elementary",
  b1: "Intermediate",
  b2: "Upper-intermediate",
  c1: "Advanced",
  c2: "Mastery",
  culture: "Korean Culture & Everyday Life",
} as const;

/** The URL segments under /lessons/ko, in course order (as KO_COURSE_LEVELS lists them). */
export const KO_LEVEL_PATHS = ["a1", "a2", "b1", "b2", "c1", "c2", "culture", "colloquial"] as const;

export type LoadedKoreanLevel = { path: string; name: string; lessons: Lesson[]; units: UnitOutline[] };

/** "a1" -> the A1 level's lessons and units, or undefined for an unknown path. */
export async function loadKoreanLevel(path: string): Promise<LoadedKoreanLevel | undefined> {
  const p = path.toLowerCase();
  switch (p) {
    case "a1": { const m = await import("./ko-a1"); return { path: p, name: KO_LEVEL_NAMES.a1, lessons: m.KO_A1_LESSONS, units: m.KO_A1_UNITS }; }
    case "a2": { const m = await import("./ko-a2"); return { path: p, name: KO_LEVEL_NAMES.a2, lessons: m.KO_A2_LESSONS, units: m.KO_A2_UNITS }; }
    case "b1": { const m = await import("./ko-b1"); return { path: p, name: KO_LEVEL_NAMES.b1, lessons: m.KO_B1_LESSONS, units: m.KO_B1_UNITS }; }
    case "b2": { const m = await import("./ko-b2"); return { path: p, name: KO_LEVEL_NAMES.b2, lessons: m.KO_B2_LESSONS, units: m.KO_B2_UNITS }; }
    case "c1": { const m = await import("./ko-c1"); return { path: p, name: KO_LEVEL_NAMES.c1, lessons: m.KO_C1_LESSONS, units: m.KO_C1_UNITS }; }
    case "c2": { const m = await import("./ko-c2"); return { path: p, name: KO_LEVEL_NAMES.c2, lessons: m.KO_C2_LESSONS, units: m.KO_C2_UNITS }; }
    case "culture": { const m = await import("./ko-culture"); return { path: p, name: KO_LEVEL_NAMES.culture, lessons: m.KO_CULTURE_LESSONS, units: m.KO_CULTURE_UNITS }; }
    case "colloquial": {
      const [m, c] = await Promise.all([import("./ko-colloquial"), import("./colloquial/ko")]);
      return { path: p, name: c.KO_COLLOQUIAL.title, lessons: m.KO_COLLOQUIAL_LESSONS, units: m.KO_COLLOQUIAL_UNITS };
    }
  }
  return undefined;
}
