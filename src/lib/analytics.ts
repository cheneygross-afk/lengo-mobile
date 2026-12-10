import { Platform } from "react-native";
import * as Application from "expo-application";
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
//   build  -- the store build number, to tell old installs apart.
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
          },
        }),
      });
    } catch {
      // ignore
    }
  })();
}

/** A JS error, cut short so it fits the event log's 2,000-character limit. */
export function trackError(error: unknown, where: string, fatal = false): void {
  const e = error instanceof Error ? error : new Error(String(error));
  trackEvent("app_error", {
    where,
    fatal,
    message: e.message.slice(0, 300),
    stack: (e.stack ?? "").split("\n").slice(0, 8).join("\n").slice(0, 1000),
  });
}
