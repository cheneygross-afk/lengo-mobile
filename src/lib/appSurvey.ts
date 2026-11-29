// The Spanish app's feedback survey: finish it once and the account gets
// 2 free months of lessons (user, 2026-11-29). The questions, the reward
// and whether this account has answered come from the website's
// /api/feedback-survey (lengo src/lib/feedbackSurvey/appSurvey.ts), which
// also gives the months. Spanish app only.
//
// The reward is for finishing the survey and nothing else. The store
// rating link on the thank-you screen is optional and comes after the
// months are already on (Apple and Google forbid rewarding reviews).
import { Linking, Platform } from "react-native";
import { supabase } from "@/lib/supabase/client";
import { IS_LANGUAGES_APP } from "@/lib/appVariant";

const SURVEY_API_URL = "https://deependspanish.com/api/feedback-survey";

export type SurveyChoiceQuestion = { id: string; kind: "choice"; prompt: string; options: string[] };
export type SurveyOpenQuestion = { id: string; kind: "open"; area: string; prompt: string; hint: string };

export type AppSurveyInfo = {
  done: boolean;
  months: number;
  choices: SurveyChoiceQuestion[];
  open: SurveyOpenQuestion[];
};

export type AppSurveyAnswers = {
  choices: Record<string, string>;
  open: Record<string, string>;
  followUpOk: boolean;
};

/** Open answers needed (the website's parseAnswers asks for at least 3). */
export const MIN_OPEN_ANSWERS = 3;

let cached: { userId: string; info: AppSurveyInfo } | null = null;

async function token(): Promise<{ token: string; userId: string } | null> {
  const { data } = await supabase.auth.getSession();
  const t = data.session?.access_token;
  const id = data.session?.user?.id;
  return t && id ? { token: t, userId: id } : null;
}

/** The survey for the signed-in learner, or null (Languages app, signed out, offline, not open). */
export async function loadAppSurvey(fresh = false): Promise<AppSurveyInfo | null> {
  if (IS_LANGUAGES_APP) return null;
  const auth = await token();
  if (!auth) return null;
  if (!fresh && cached && cached.userId === auth.userId) return cached.info;
  try {
    const res = await fetch(`${SURVEY_API_URL}?app=1`, { headers: { Authorization: `Bearer ${auth.token}` } });
    if (!res.ok) return null;
    const json = await res.json();
    if (!json?.ok || !Array.isArray(json.open)) return null;
    const info: AppSurveyInfo = { done: !!json.done, months: Number(json.months) || 2, choices: json.choices ?? [], open: json.open };
    cached = { userId: auth.userId, info };
    return info;
  } catch {
    return null;
  }
}

export type SubmitResult =
  | { ok: true; rewarded: boolean; months: number; until: string | null; method: string | null }
  | { ok: false; error: string };

export async function submitAppSurvey(answers: AppSurveyAnswers): Promise<SubmitResult> {
  const auth = await token();
  if (!auth) return { ok: false, error: "Please log in first." };
  try {
    const res = await fetch(SURVEY_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${auth.token}` },
      body: JSON.stringify({ app: true, ...answers }),
    });
    const json = await res.json().catch(() => null);
    if (res.status === 409) {
      if (cached && cached.userId === auth.userId) cached.info = { ...cached.info, done: true };
      return { ok: false, error: json?.error ?? "You've already answered this survey. Thank you!" };
    }
    if (!res.ok || !json?.ok) return { ok: false, error: json?.error ?? "Couldn't send your answers. Please try again." };
    if (cached && cached.userId === auth.userId) cached.info = { ...cached.info, done: true };
    return { ok: true, rewarded: !!json.rewarded, months: Number(json.months) || 2, until: json.until ?? null, method: json.method ?? null };
  } catch {
    return { ok: false, error: "Couldn't reach Deep End. Check your connection and try again." };
  }
}

const IOS_REVIEW_URL = "itms-apps://apps.apple.com/app/id6833221316?action=write-review";
const ANDROID_REVIEW_URL = "market://details?id=com.deependspanish.app";
const ANDROID_WEB_URL = "https://play.google.com/store/apps/details?id=com.deependspanish.app";

/** Opens the store page to rate the app. Optional; nothing depends on it. */
export async function openStoreRating(): Promise<void> {
  try {
    await Linking.openURL(Platform.OS === "ios" ? IOS_REVIEW_URL : ANDROID_REVIEW_URL);
  } catch {
    if (Platform.OS !== "ios") await Linking.openURL(ANDROID_WEB_URL).catch(() => {});
  }
}
