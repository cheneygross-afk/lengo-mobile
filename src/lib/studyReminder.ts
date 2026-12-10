// Study reminders on the phone (retention fix, 2026-12-01): most new
// learners left during their first lesson and never came back, and app
// learners rarely open email. After a lesson (started or finished) the app
// keeps two local reminders queued: one a day later, at about the same
// time of day, and one three days later. Studying again moves both ahead,
// so someone who studies every day never sees one. Nothing is sent from a
// server; turning notifications off in Settings stops them.
//
// Permission is asked once: after the setup questions, when leaving a
// lesson partway, or at the end of a lesson, whichever comes first (never
// on first open).
import * as Notifications from "expo-notifications";
import { readJSON, writeJSON } from "./storage/asyncStore";
import { trackEvent } from "./analytics";

const IDS_KEY = "deepend-study-reminder-ids";
const ASKED_KEY = "deepend-study-reminder-asked";

const HOUR = 60 * 60 * 1000;

// Wording (owner to approve before it reaches learners).
export const REMINDERS = [
  { afterDays: 1, title: "Your next lesson is ready", body: "About 5 minutes. Pick up right where you left off." },
  { afterDays: 3, title: "Jump back in.", body: "Your next lesson takes about 5 minutes. Start it now." },
] as const;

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

/** Replace the queued reminders with fresh ones from now. */
export async function queueStudyReminders(): Promise<void> {
  ensureHandler();
  if (!(await allowed())) return;
  try {
    const old = await readJSON<string[]>(IDS_KEY, []);
    for (const id of old) await Notifications.cancelScheduledNotificationAsync(id).catch(() => {});
    const ids: string[] = [];
    for (const r of REMINDERS) {
      // Same time of day, on the hour (between 8 AM and 9 PM).
      const at = new Date(Date.now() + r.afterDays * 24 * HOUR);
      at.setMinutes(0, 0, 0);
      at.setHours(Math.min(21, Math.max(8, at.getHours())));
      ids.push(
        await Notifications.scheduleNotificationAsync({
          content: { title: r.title, body: r.body },
          trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: at },
        })
      );
    }
    await writeJSON(IDS_KEY, ids);
  } catch {
    // best-effort
  }
}

/** Logs a tap on a study reminder ("reminder_opened"), once per app run. */
export function trackReminderTaps(): void {
  try {
    Notifications.addNotificationResponseReceivedListener((r) => {
      trackEvent("reminder_opened", { title: r.notification.request.content.title ?? null });
    });
  } catch {
    // no native module (an older build)
  }
}
