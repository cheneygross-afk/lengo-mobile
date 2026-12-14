// Study reminders on the phone (retention fix, 2026-12-01): most new
// learners left during their first lesson and never came back, and app
// learners rarely open email. After a lesson (started or finished) the app
// keeps a few local reminders queued (planReminders below): one a day
// later, at about the same time of day, one three days later and a
// "come back" a week later. A learner with a streak going gets "keep your
// streak" at 7 PM on the day it would end instead of the day-later one
// (app audit 2026-12-13). Studying again moves them all ahead, so someone
// who studies every day never sees one. Nothing is sent from a server
// (no remote push); they only show if the learner allowed notifications,
// and turning notifications off in the phone's Settings stops them.
//
// Permission is asked once: after the setup questions, when leaving a
// lesson partway, or at the end of a lesson, whichever comes first (never
// on first open).
import * as Notifications from "expo-notifications";
import { readJSON, writeJSON } from "./storage/asyncStore";
import { trackEvent } from "./analytics";
// studyDays.ts imports this file too (it re-queues when a day is counted).
// Each only calls the other from inside functions, never while loading.
import { getStudySummary } from "./studyDays";

const IDS_KEY = "deepend-study-reminder-ids";
const ASKED_KEY = "deepend-study-reminder-asked";

const HOUR = 60 * 60 * 1000;

// Wording (owner to approve before it reaches learners).
export const REMINDERS = [
  { afterDays: 1, title: "Your next lesson is ready", body: "About 5 minutes. Pick up right where you left off." },
  { afterDays: 3, title: "Jump back in.", body: "Your next lesson takes about 5 minutes. Start it now." },
] as const;

// A streak worth a reminder, and when on the day it would end.
const STREAK_MIN_DAYS = 2;
const STREAK_HOUR = 19;
const COMEBACK_DAYS = 7;

/** Wording of the two newer reminders (owner to approve before it reaches learners). */
export function streakReminderText(days: number): { title: string; body: string } {
  return { title: `Keep your ${days}-day streak`, body: "A few minutes today keeps it going. Your next lesson is ready." };
}
export const COMEBACK_REMINDER = { title: "It's been a week", body: "Your lessons are right where you left them. Five minutes gets you going again." } as const;

export type PlannedReminder = { kind: "next" | "streak" | "later" | "comeback"; at: Date; title: string; body: string };

/** The same time of day `days` from now, on the hour, between 8 AM and 9 PM. */
function daysLater(now: Date, days: number): Date {
  const at = new Date(now.getTime() + days * 24 * HOUR);
  at.setMinutes(0, 0, 0);
  at.setHours(Math.min(21, Math.max(8, at.getHours())));
  return at;
}

/**
 * The reminders to keep queued, worked out from now and the learner's
 * streak (no phone needed, so scripts/check-app.ts can check it):
 *   - streak of 2+ days: "keep your streak" at 7 PM on the day it would
 *     end (today if today isn't counted yet and it's before 6 PM, else
 *     tomorrow); otherwise "your next lesson is ready" a day from now;
 *   - "jump back in" three days from now;
 *   - "it's been a week" seven days from now.
 */
export function planReminders(now: Date, streak: { current: number; studiedToday: boolean } | null): PlannedReminder[] {
  const out: PlannedReminder[] = [];
  if (streak && streak.current >= STREAK_MIN_DAYS) {
    const at = new Date(now);
    if (streak.studiedToday || now.getHours() >= STREAK_HOUR - 1) at.setDate(at.getDate() + 1);
    at.setHours(STREAK_HOUR, 0, 0, 0);
    out.push({ kind: "streak", at, ...streakReminderText(streak.current) });
  } else {
    out.push({ kind: "next", at: daysLater(now, REMINDERS[0].afterDays), title: REMINDERS[0].title, body: REMINDERS[0].body });
  }
  out.push({ kind: "later", at: daysLater(now, REMINDERS[1].afterDays), title: REMINDERS[1].title, body: REMINDERS[1].body });
  out.push({ kind: "comeback", at: daysLater(now, COMEBACK_DAYS), title: COMEBACK_REMINDER.title, body: COMEBACK_REMINDER.body });
  return out;
}

let handlerSet = false;
function ensureHandler() {
  if (handlerSet) return;
  handlerSet = true;
  try {
    // A reminder that fires while the app is open isn't shown.
    Notifications.setNotificationHandler({
      handleNotification: async () => ({ shouldShowBanner: false, shouldShowList: false, shouldPlaySound: false, shouldSetBadge: false }),
    });
  } catch {
    // no native module (an older build): reminders are off
  }
}

async function allowed(): Promise<boolean> {
  try {
    const p = await Notifications.getPermissionsAsync();
    return p.granted;
  } catch {
    return false;
  }
}

/** Ask for permission once (setup, leaving a lesson, or a lesson's end). */
export async function askForStudyReminders(): Promise<void> {
  try {
    if (await readJSON<boolean>(ASKED_KEY, false)) return;
    const p = await Notifications.getPermissionsAsync();
    if (p.granted || !p.canAskAgain) {
      await writeJSON(ASKED_KEY, true);
      return;
    }
    await writeJSON(ASKED_KEY, true);
    const answer = await Notifications.requestPermissionsAsync();
    trackEvent("reminders_permission", { granted: answer.granted });
    await queueStudyReminders();
  } catch {
    // best-effort
  }
}

/** Replace the queued reminders with fresh ones from now. Does nothing
 * unless the learner has allowed notifications. One at a time, so two
 * calls close together (a lesson's end and its day being counted) can't
 * leave doubles queued. */
export function queueStudyReminders(): Promise<void> {
  queue = queue.then(queueNow, queueNow);
  return queue;
}

let queue: Promise<void> = Promise.resolve();

async function queueNow(): Promise<void> {
  ensureHandler();
  if (!(await allowed())) return;
  try {
    const old = await readJSON<string[]>(IDS_KEY, []);
    for (const id of old) await Notifications.cancelScheduledNotificationAsync(id).catch(() => {});
    await writeJSON(IDS_KEY, []);
    const streak = await getStudySummary()
      .then((s) => s.streak)
      .catch(() => null);
    const ids: string[] = [];
    for (const r of planReminders(new Date(), streak)) {
      ids.push(
        await Notifications.scheduleNotificationAsync({
          content: { title: r.title, body: r.body, data: { kind: r.kind } },
          trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: r.at },
        })
      );
      await writeJSON(IDS_KEY, ids);
    }
  } catch {
    // best-effort
  }
}

/** Logs a tap on a study reminder ("reminder_opened"), once per app run. */
export function trackReminderTaps(): void {
  try {
    Notifications.addNotificationResponseReceivedListener((r) => {
      const c = r.notification.request.content;
      trackEvent("reminder_opened", { title: c.title ?? null, kind: (c.data as { kind?: string } | null)?.kind ?? null });
    });
  } catch {
    // no native module (an older build)
  }
}
