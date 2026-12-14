// Finding a Spanish lesson by its slug, for everything outside the course's
// own screen: review (the daily mix and the unified review), the lessons
// saved for later, grammar guides, the placement test's "see the lesson"
// links, trouble spots, notes.
//
// The Spanish course is downloaded unit by unit (lessons/newCourse.ts), so
// a lesson is only there once its unit is on the phone. Every lookup here
// therefore has three outcomes:
//
//   - the lesson;
//   - "gone": the course has no step with that slug. A learner's saved
//     progress, review schedule or links can still name a lesson of the
//     older Spanish course that was removed on 2026-12-13 (or of Cosas
//     Coloquiales, which went with it). Callers leave those out quietly;
//   - "unavailable": the course has it, but the outline or the unit can't
//     be read right now (offline and never downloaded). Callers skip it
//     this time and keep whatever they had saved about it.
//
// Progress is kept under the same tracks ("a1" ... "c2") and slugs as
// before, so what a learner finished in the older course still counts
// wherever the course kept the lesson.
import { useEffect, useState } from "react";
import type { Lesson } from "./types";
import { getCompletedMap } from "./completion";
import { allSteps, lessonOfStep, loadNewCourse, loadNewUnit, unitOf, type NewCourse, type NewStep } from "./newCourse";

/** The tracks the Spanish course keeps progress under, in course order. */
export const SPANISH_TRACKS = ["a1", "a2", "b1", "b2", "c1", "c2"];

/** The older course's side module, Cosas Coloquiales. Its lessons are back
 * as the course's bonus level "Colloquial Spanish & Culture" (levelPath
 * "colloquial"), and keep their progress under this old name, so what a
 * learner finished there stays finished (as on the website). */
export const REMOVED_SPANISH_TRACKS = ["cosas-coloquiales"];

/** Every track the Spanish course keeps progress, saved lessons and missed
 * questions under: the six levels, then the bonus level's lessons
 * ("cosas-coloquiales") and its unit checks ("colloquial"). */
export const SPANISH_PROGRESS_TRACKS = [...SPANISH_TRACKS, "cosas-coloquiales", "colloquial"];

export function isSpanishTrack(levelPath: string | null | undefined): boolean {
  return !!levelPath && SPANISH_TRACKS.includes(levelPath);
}

/** True for a levelPath that can only mean Spanish: one of its tracks, or
 * a track of the older course that no longer exists. */
export function isSpanishOrRemovedTrack(levelPath: string | null | undefined): boolean {
  return isSpanishTrack(levelPath) || (!!levelPath && REMOVED_SPANISH_TRACKS.includes(levelPath));
}

export type SpanishLesson = { lesson: Lesson; step: NewStep; course: NewCourse };
export type SpanishLookup = SpanishLesson | "gone" | "unavailable";

/** The course outline, or null when it can't be read at all. */
export function spanishCourse(): Promise<NewCourse | null> {
  return loadNewCourse().catch(() => null);
}

/** The course outline for a screen: null until it is read, and if it can't be. */
export function useSpanishCourse(): NewCourse | null {
  const [course, setCourse] = useState<NewCourse | null>(null);
  useEffect(() => {
    let cancelled = false;
    void spanishCourse().then((c) => {
      if (!cancelled) setCourse(c);
    });
    return () => {
      cancelled = true;
    };
  }, []);
  return course;
}

/** The course's step with this slug: on `track` when given and it has one,
 * else anywhere (slugs don't repeat across the course's tracks). */
export function spanishStep(course: NewCourse, slug: string, track?: string | null): NewStep | undefined {
  const steps = allSteps(course).filter((s) => s.slug === slug);
  return (track ? steps.find((s) => s.track === track) : undefined) ?? steps[0];
}

/** Every "track/slug" the course has (for pruning saved schedules). */
export function spanishStepKeys(course: NewCourse): Set<string> {
  return new Set(allSteps(course).map((s) => `${s.track}/${s.slug}`));
}

// Lessons already looked up this run, by slug.
const found = new Map<string, SpanishLesson>();
let version = 0;

/** Goes up each time a lesson is added to the ones found so far (for
 * caches built from them). */
export function spanishLessonsVersion(): number {
  return version;
}

/** The Spanish lessons found so far this run (never asks the website). */
export function spanishLessonsFound(): SpanishLesson[] {
  return [...found.values()];
}

/** A lesson found earlier this run, without loading anything. */
export function spanishLessonIfFound(slug: string): SpanishLesson | undefined {
  return found.get(slug);
}

async function lessonOf(course: NewCourse, step: NewStep): Promise<SpanishLookup> {
  const kept = found.get(step.slug);
  if (kept && kept.step.key === step.key) return kept;
  const unit = unitOf(course, step.unit);
  if (!unit) return "gone";
  try {
    const data = await loadNewUnit(unit, course.course);
    const lesson = lessonOfStep(data, step);
    if (!lesson) return "gone";
    const hit = { lesson, step, course };
    found.set(step.slug, hit);
    version += 1;
    return hit;
  } catch {
    return "unavailable";
  }
}

/** One Spanish lesson by slug (and its track, when the caller knows it). */
export async function loadSpanishLesson(slug: string, track?: string | null): Promise<SpanishLookup> {
  const course = await spanishCourse();
  if (!course) return "unavailable";
  const step = spanishStep(course, slug, track);
  return step ? lessonOf(course, step) : "gone";
}

/** Several at once, in the order given. */
export async function loadSpanishLessons(wanted: { slug: string; levelPath?: string | null }[]): Promise<SpanishLookup[]> {
  const course = await spanishCourse();
  if (!course) return wanted.map(() => "unavailable" as const);
  const out: SpanishLookup[] = [];
  // One at a time: lessons of the same unit share one download.
  for (const w of wanted) {
    const step = spanishStep(course, w.slug, w.levelPath);
    out.push(step ? await lessonOf(course, step) : "gone");
  }
  return out;
}

/** Loads the lessons the learner has finished (for the unified review,
 * which draws questions from every lesson they've done). Units that can't
 * be read right now are simply left out this time. */
export async function loadStudiedSpanishLessons(): Promise<SpanishLesson[]> {
  const course = await spanishCourse();
  if (!course) return [];
  const maps: Record<string, Record<string, boolean>> = {};
  for (const track of new Set(allSteps(course).map((s) => s.track))) maps[track] = await getCompletedMap(track).catch(() => ({}));
  const out: SpanishLesson[] = [];
  for (const step of allSteps(course)) {
    if (!maps[step.track]?.[step.slug]) continue;
    const hit = await lessonOf(course, step);
    if (typeof hit !== "string") out.push(hit);
  }
  return out;
}
