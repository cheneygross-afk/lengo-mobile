// The app's storage for "Today's review" (see dailyReview.ts, shared with
// the website): the daily-mix schedule in AsyncStorage, and the combined
// count -- missed questions + daily mix + Spanish flashcards due -- shown
// on Home. Mirrors the website's src/lib/todaysReview.ts.
import { readJSON, writeJSON } from "@/lib/storage/asyncStore";
import {
  MIX_STORAGE_KEY,
  dailyMixQuestionCount,
  scheduleLesson,
  seedSchedule,
  type SpacedSchedule,
  type TodaysReviewCounts,
} from "@/lib/dailyReview";
import { getDueMissedQuestions } from "@/lib/lessons/missedQuestions";
import { getCompletedMap } from "@/lib/lessons/completion";
import { loadFlashcards } from "@/lib/flashcards/store";
import { getDueCardsForToday } from "@/lib/learnerPrefs";
import { courseOfLevelPath } from "@/lib/courses";
import { getDueConcepts, unifiedReviewEnabled } from "@/lib/attempts";
import { DAILY_BUDGET } from "@/lib/curriculum/queue";
import { FRENCH_LEVEL_PATHS } from "@/lib/lessons/french";
import { GERMAN_LEVEL_PATHS } from "@/lib/lessons/german";
import { PORTUGUESE_LEVEL_PATHS } from "@/lib/lessons/portuguese";
import { KOREAN_LEVEL_PATHS } from "@/lib/lessons/korean";
import { ITALIAN_LEVEL_PATHS } from "@/lib/lessons/italian";
import { keptCourse } from "@/lib/lessons/newCourse";
import { SPANISH_PROGRESS_TRACKS, spanishStepKeys } from "@/lib/lessons/newCourseLessons";

/** Spanish tracks Today's review reads missed questions from, in course
 * order: the six levels, then the bonus level "Colloquial Spanish &
 * Culture" (its lessons under "cosas-coloquiales", the older course's name
 * for them, and its unit checks under "colloquial"). */
export const SPANISH_REVIEW_TRACKS = SPANISH_PROGRESS_TRACKS;

/** The French course's own Today's review, as on the website
 * (/lessons/fr/review): the questions missed in its lessons, then its
 * flashcards. No daily mix. */
export async function getFrenchReviewCounts(now: number = Date.now()): Promise<TodaysReviewCounts> {
  const missedLists = await Promise.all(FRENCH_LEVEL_PATHS.map((lp) => getDueMissedQuestions(lp, now)));
  const cards = Object.values(await loadFlashcards()).filter((c) => courseOfLevelPath(c.levelPath) === "fr");
  return {
    missed: missedLists.reduce((n, l) => n + l.length, 0),
    mix: 0,
    cards: (await getDueCardsForToday(cards)).length,
  };
}

/** The German course's own Today's review, the same way (/lessons/de/review
 * on the website): its missed questions, then its flashcards. */
export async function getGermanReviewCounts(now: number = Date.now()): Promise<TodaysReviewCounts> {
  const missedLists = await Promise.all(GERMAN_LEVEL_PATHS.map((lp) => getDueMissedQuestions(lp, now)));
  const cards = Object.values(await loadFlashcards()).filter((c) => courseOfLevelPath(c.levelPath) === "de");
  return {
    missed: missedLists.reduce((n, l) => n + l.length, 0),
    mix: 0,
    cards: (await getDueCardsForToday(cards)).length,
  };
}

/** The Brazilian Portuguese course's own Today's review, the same way
 * (/lessons/pt/review on the website): its missed questions, then its
 * flashcards. */
export async function getPortugueseReviewCounts(now: number = Date.now()): Promise<TodaysReviewCounts> {
  const missedLists = await Promise.all(PORTUGUESE_LEVEL_PATHS.map((lp) => getDueMissedQuestions(lp, now)));
  const cards = Object.values(await loadFlashcards()).filter((c) => courseOfLevelPath(c.levelPath) === "pt");
  return {
    missed: missedLists.reduce((n, l) => n + l.length, 0),
    mix: 0,
    cards: (await getDueCardsForToday(cards)).length,
  };
}

/** The Korean course's own Today's review, the same way (/lessons/ko/review
 * on the website): the questions missed in its lessons, Hangul through
 * Mastery and the Culture module, then its flashcards. */
export async function getKoreanReviewCounts(now: number = Date.now()): Promise<TodaysReviewCounts> {
  const missedLists = await Promise.all(KOREAN_LEVEL_PATHS.map((lp) => getDueMissedQuestions(lp, now)));
  const cards = Object.values(await loadFlashcards()).filter((c) => courseOfLevelPath(c.levelPath) === "ko");
  return {
    missed: missedLists.reduce((n, l) => n + l.length, 0),
    mix: 0,
    cards: (await getDueCardsForToday(cards)).length,
  };
}

/** The Italian course's own Today's review, the same way (/lessons/it/review
 * on the website): the questions missed in its lessons, Beginner through
 * Mastery and the Culture module, then its flashcards. */
export async function getItalianReviewCounts(now: number = Date.now()): Promise<TodaysReviewCounts> {
  const missedLists = await Promise.all(ITALIAN_LEVEL_PATHS.map((lp) => getDueMissedQuestions(lp, now)));
  const cards = Object.values(await loadFlashcards()).filter((c) => courseOfLevelPath(c.levelPath) === "it");
  return {
    missed: missedLists.reduce((n, l) => n + l.length, 0),
    mix: 0,
    cards: (await getDueCardsForToday(cards)).length,
  };
}

export async function loadSchedule(): Promise<SpacedSchedule> {
  const s = await readJSON<SpacedSchedule>(MIX_STORAGE_KEY, {});
  return s && typeof s === "object" ? s : {};
}

export async function saveSchedule(schedule: SpacedSchedule): Promise<void> {
  await writeJSON(MIX_STORAGE_KEY, schedule);
}

/** Called when a Spanish lesson is passed. */
export async function scheduleLessonForReview(levelPath: string, slug: string): Promise<void> {
  if (courseOfLevelPath(levelPath) !== "es") return;
  const before = await loadSchedule();
  const after = scheduleLesson(before, levelPath, slug);
  if (after !== before) await saveSchedule(after);
}

/** Brings in lessons finished before the schedule existed, or on the
 * website (call after completions are synced from the account).
 *
 * Only lessons the Spanish course has are scheduled, and entries for
 * lessons it doesn't have are taken out: a learner's completions can
 * still name lessons of the older course that was removed on 2026-12-13,
 * which have no questions to ask any more (they would only inflate the
 * review count). Without the course outline (it can't be read at all)
 * nothing is added or removed this time. */
export async function seedScheduleFromCompletions(): Promise<SpacedSchedule> {
  const before = await loadSchedule();
  const course = await keptCourse().catch(() => null);
  if (!course) return before;
  const inCourse = spanishStepKeys(course);
  const kept = Object.entries(before).filter(([, e]) => courseOfLevelPath(e.levelPath) !== "es" || inCourse.has(`${e.levelPath}/${e.slug}`));
  const pruned: SpacedSchedule = kept.length === Object.keys(before).length ? before : Object.fromEntries(kept);
  const completed = await Promise.all(
    SPANISH_PROGRESS_TRACKS.map(async (levelPath) => {
      const map = await getCompletedMap(levelPath);
      return { levelPath, slugs: Object.keys(map).filter((s) => map[s] && inCourse.has(`${levelPath}/${s}`)) };
    })
  );
  const after = seedSchedule(pruned, completed);
  if (after !== before) await saveSchedule(after);
  return after;
}

export async function getTodaysReviewCounts(now: number = Date.now()): Promise<TodaysReviewCounts> {
  if (await unifiedReviewEnabled()) {
    // The unified review (rollout flag): one queue from the per-concept
    // scheduler, missed questions folded in as lapses (lib/attempts.ts).
    const due = await getDueConcepts("es", now);
    const cards = Object.values(await loadFlashcards()).filter((c) => courseOfLevelPath(c.levelPath) === "es");
    return {
      missed: 0,
      mix: Math.min(DAILY_BUDGET, due.reduce((n, d) => n + (d.lapsedRecently ? 2 : 1), 0)),
      cards: (await getDueCardsForToday(cards)).length,
    };
  }
  const missedLists = await Promise.all(SPANISH_REVIEW_TRACKS.map((lp) => getDueMissedQuestions(lp, now)));
  const cards = Object.values(await loadFlashcards()).filter((c) => courseOfLevelPath(c.levelPath) === "es");
  return {
    missed: missedLists.reduce((n, l) => n + l.length, 0),
    mix: dailyMixQuestionCount(await loadSchedule(), now),
    cards: (await getDueCardsForToday(cards)).length,
  };
}
