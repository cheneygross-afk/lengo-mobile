// Fills in the older Spanish course's lessons (sections and questions)
// from the website, level by level, because the app only carries their
// outline (see index.ts). The website writes one file per level in
// prebuild (lengo scripts/build-app-spanish.ts):
//
//   <origin>/spanish/index.json     { a1: { hash }, a2: { hash }, ... }
//   <origin>/spanish/<level>.json   { hash, lessons: { slug: { sections, exercises } } }
//
// The first time a level is needed it is downloaded and kept on the
// phone; after that the kept copy is used at once, and a newer one is
// fetched behind it when the hash has changed, for the next launch (never
// swapped in under a lesson that is open). In a build that carries the
// whole course (scripts, tests) every level is ready from the start.
import { Directory, File, Paths } from "expo-file-system";
import type { Exercise, Lesson, LessonSection } from "../types";
import { LESSON_SOURCES } from "../registry";
import { getCompletedMap } from "../completion";
import type { OldSpanishLevel } from "./index";

export type { OldSpanishLevel };

const ORIGIN = "https://deependlanguages.com/app-content/v1/spanish";

export const OLD_SPANISH_LEVELS: OldSpanishLevel[] = ["a1", "a2", "b1", "b2", "c1", "c2", "cosas-coloquiales"];

type Body = { hash: string; lessons: Record<string, { sections: LessonSection[]; exercises: Exercise[] }> };

export function isOldSpanishLevel(levelPath: string | null | undefined): levelPath is OldSpanishLevel {
  return !!levelPath && (OLD_SPANISH_LEVELS as string[]).includes(levelPath);
}

const filled = new Set<OldSpanishLevel>();
const pending = new Map<OldSpanishLevel, Promise<boolean>>();
let version = 0;

/** Goes up each time a level is filled in (for caches built from lesson content). */
export function oldSpanishVersion(): number {
  return version;
}

function lessonsOf(level: OldSpanishLevel): Lesson[] {
  return LESSON_SOURCES[level].lessons;
}

/** True when the level's lessons have their sections and questions. */
export function oldSpanishReady(level: OldSpanishLevel): boolean {
  if (filled.has(level)) return true;
  // The whole course is built in (not the app's outline-only copy).
  if (lessonsOf(level).some((l) => l.exercises.length > 0)) {
    filled.add(level);
    return true;
  }
  return false;
}

function keptFile(level: OldSpanishLevel): File | null {
  try {
    const dir = new Directory(Paths.document, "spanish-lessons");
    dir.create({ intermediates: true, idempotent: true });
    return new File(dir, `${level}.json`);
  } catch {
    return null;
  }
}

function valid(d: unknown): d is Body {
  const b = d as Body | null;
  return !!b && typeof b.hash === "string" && !!b.lessons && typeof b.lessons === "object";
}

async function readKept(level: OldSpanishLevel): Promise<Body | null> {
  try {
    const f = keptFile(level);
    if (!f || !f.exists) return null;
    const data: unknown = JSON.parse(await f.text());
    return valid(data) ? data : null;
  } catch {
    return null;
  }
}

async function download(level: OldSpanishLevel, hash?: string): Promise<Body> {
  const res = await fetch(`${ORIGIN}/${level}.json${hash ? `?h=${hash}` : ""}`);
  if (!res.ok) throw new Error(`spanish ${level}: HTTP ${res.status}`);
  const text = await res.text();
  const data: unknown = JSON.parse(text);
  if (!valid(data)) throw new Error(`spanish ${level}: unexpected content`);
  try {
    keptFile(level)?.write(text);
  } catch {
    // Couldn't keep it (storage full): the lessons still open this time.
  }
  return data;
}

async function latestHash(level: OldSpanishLevel): Promise<string | null> {
  try {
    const res = await fetch(`${ORIGIN}/index.json?t=${Math.floor(Date.now() / 3_600_000)}`);
    if (!res.ok) return null;
    const index = (await res.json()) as Record<string, { hash?: string } | undefined>;
    return index[level]?.hash ?? null;
  } catch {
    return null;
  }
}

function fill(level: OldSpanishLevel, body: Body) {
  for (const lesson of lessonsOf(level)) {
    const content = body.lessons[lesson.slug];
    if (!content) continue;
    lesson.sections = content.sections ?? [];
    lesson.exercises = content.exercises ?? [];
  }
  filled.add(level);
  version += 1;
}

/** Makes the level's lessons whole. False when it couldn't (offline with
 * nothing kept yet); the screen then says to connect and try again. */
export function loadOldSpanishLevel(level: OldSpanishLevel): Promise<boolean> {
  if (oldSpanishReady(level)) return Promise.resolve(true);
  const running = pending.get(level);
  if (running) return running;
  const job = (async () => {
    const kept = await readKept(level);
    if (kept) {
      fill(level, kept);
      // A newer copy, if there is one, is kept for next time.
      void latestHash(level).then((h) => (h && h !== kept.hash ? download(level, h) : null)).catch(() => {});
      return true;
    }
    try {
      fill(level, await download(level, (await latestHash(level)) ?? undefined));
      return true;
    } catch {
      return false;
    }
  })().finally(() => pending.delete(level));
  pending.set(level, job);
  return job;
}

/** Loads several levels; true when all of them are ready. */
export async function loadOldSpanishLevels(levels: Iterable<string>): Promise<boolean> {
  const wanted = [...new Set(levels)].filter(isOldSpanishLevel);
  const results = await Promise.all(wanted.map((l) => loadOldSpanishLevel(l)));
  return results.every(Boolean);
}

/** Loads the levels the learner has finished lessons in (for the review,
 * which draws questions from every lesson they've done). Levels that
 * can't load (offline) are simply left out this time. */
export async function loadOldSpanishStudied(): Promise<void> {
  const maps = await Promise.all(OLD_SPANISH_LEVELS.map((l) => getCompletedMap(l).catch(() => ({}))));
  await loadOldSpanishLevels(OLD_SPANISH_LEVELS.filter((_, i) => Object.values(maps[i]).some(Boolean)));
}
