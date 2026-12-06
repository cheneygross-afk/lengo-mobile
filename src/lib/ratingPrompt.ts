// Apple's / Google's own "Enjoying Deep End?" rating pop-up, asked once,
// right after a learner finishes their 2nd lesson for the first time
// (user, 2026-12-06). Spanish app only; the Languages app never asks.
//
// Nothing is offered for a rating (Apple 5.6.1 and Google forbid
// incentivized reviews), and the system decides whether the pop-up really
// shows (Apple: at most 3 times a year per person).
import * as StoreReview from "expo-store-review";
import { readJSON, writeJSON } from "@/lib/storage/asyncStore";
import { IS_LANGUAGES_APP } from "@/lib/appVariant";

const COUNT_KEY = "deepend-rating-prompt-lessons";
const ASKED_KEY = "deepend-rating-prompt-asked";
const ASK_AFTER_LESSONS = 2;

/** Call when a lesson is passed for the first time. */
export async function noteLessonFinishedForRating(): Promise<void> {
  if (IS_LANGUAGES_APP) return;
  try {
    if (await readJSON<boolean>(ASKED_KEY, false)) return;
    const count = (await readJSON<number>(COUNT_KEY, 0)) + 1;
    await writeJSON(COUNT_KEY, count);
    if (count < ASK_AFTER_LESSONS) return;
    if (!(await StoreReview.hasAction())) return;
    await writeJSON(ASKED_KEY, true);
    // A moment for the lesson's end screen to show first.
    setTimeout(() => {
      StoreReview.requestReview().catch(() => {});
    }, 1500);
  } catch {
    // Never let the rating pop-up get in the way of a lesson.
  }
}
