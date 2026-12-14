import { Platform } from "react-native";
import * as Application from "expo-application";
import * as Updates from "expo-updates";
import { supabase } from "@/lib/supabase/client";
import { readJSON, writeJSON } from "@/lib/storage/asyncStore";
import { IS_LANGUAGES_APP } from "@/lib/appVariant";

// The app's side of the website's event log (/api/analytics/track, read on
// /admin/analytics): sign-up, onboarding, lesson started and finished, so
// the first-lesson numbers count phone learners too. Fire-and-forget: a
// tracking failure never touches the lesson. Every event carries
// platform "ios" or "android" so the dashboard can tell them apart.
//
// Since the app review (2026-12-10) every event also carries:
//   device -- a random id kept on this phone, so a guest's try-out lesson
//             can be linked to the account they make afterwards;
//   app    -- "spanish" or "languages" (Deep End);
//   build  -- the store build number, to tell old installs apart;
//   version -- the app version ("1.0.5"), since the audit of 2026-12-13.
const TRACK_URL = "https://deependspanish.com/api/analytics/track";
const DEVICE_KEY = "deepend-device-id";

let deviceId: Promise<string> | null = null;
function getDeviceId(): Promise<string> {
  if (!deviceId) {
    deviceId = readJSON<string | null>(DEVICE_KEY, null).then(async (saved) => {
      if (saved) return saved;
      const fresh = `d_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
      await writeJSON(DEVICE_KEY, fresh);
      return fresh;
    });
  }
  return deviceId;
}

export function trackEvent(event: string, metadata: Record<string, unknown> = {}, path?: string): void {
  void (async () => {
    try {
      const { data } = await supabase.auth.getSession();
      const token = data.session?.access_token;
      const device = await getDeviceId();
      await fetch(TRACK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: JSON.stringify({
          event_name: event,
          path: path ? `app:${path}` : "app",
          metadata: {
            ...metadata,
            platform: Platform.OS,
            device,
            app: IS_LANGUAGES_APP ? "languages" : "spanish",
            build: Application.nativeBuildVersion ?? null,
            version: Application.nativeApplicationVersion ?? null,
          },
        }),
      });
    } catch {
      // ignore
    }
  })();
}

/** Which code was running, for reading an error's stack later: the phone's
 * system version, and the over-the-air update the JavaScript came from
 * (null when it is the JavaScript the store build shipped with). The
 * update id is what finds the matching source map (docs/crash-reporting.md). */
function runningCode(): Record<string, unknown> {
  let update: string | null = null;
  let runtime: string | null = null;
  let channel: string | null = null;
  try {
    update = Updates.isEmbeddedLaunch ? null : Updates.updateId ?? null;
    runtime = Updates.runtimeVersion ?? null;
    channel = Updates.channel ?? null;
  } catch {
    // no updates module (Expo Go)
  }
  return { os: String(Platform.Version), update, runtime, channel };
}

/** An error's message and the top of its stack, cut short so the whole
 * event fits the event log's 2,000-character limit. */
export function errorSummary(error: unknown): { name: string; message: string; stack: string } {
  const e = error instanceof Error ? error : new Error(typeof error === "string" ? error : safeString(error));
  return {
    name: (e.name || "Error").slice(0, 60),
    message: e.message.slice(0, 300),
    stack: (e.stack ?? "").split("\n").slice(0, 8).join("\n").slice(0, 1000),
  };
}

function safeString(value: unknown): string {
  try {
    return typeof value === "object" && value !== null ? JSON.stringify(value) ?? String(value) : String(value);
  } catch {
    return "unknown error";
  }
}

/** A JS error, sent to the website's event log ("app_error") with the app
 * version, build, platform, system version and update it happened on. */
export function trackError(error: unknown, where: string, fatal = false): void {
  trackEvent("app_error", fitted({ where, fatal, ...errorSummary(error), ...runningCode() }));
}

// The event log refuses metadata over 2,000 characters as JSON; trackEvent
// adds about 150 of its own (platform, device, app, build, version).
const MAX_ERROR_JSON = 1750;
/** Shortens the stack until the event fits, so a long one is cut, not lost. */
function fitted(meta: Record<string, unknown>): Record<string, unknown> {
  let stack = typeof meta.stack === "string" ? meta.stack : "";
  let out = meta;
  while (JSON.stringify(out).length > MAX_ERROR_JSON && stack.length > 0) {
    stack = stack.slice(0, Math.max(0, stack.length - 100));
    out = { ...meta, stack };
  }
  return out;
}

/** What to keep on the phone about a fatal error, so the next launch can
 * send it with the update it happened on (the app may restart on a newer one). */
export function errorSnapshot(error: unknown): Record<string, unknown> {
  return { ...errorSummary(error), ...runningCode() };
}

/** A fatal error kept from the last run (see ErrorBoundary.tsx), sent now. */
export function trackSavedError(saved: Record<string, unknown>): void {
  trackEvent("app_error", fitted({ ...runningCode(), ...saved, where: saved.where ?? "global", fatal: true, lastRun: true }));
}
