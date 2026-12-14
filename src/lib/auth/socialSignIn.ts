// One-tap sign-in (app review 2026-12-10): "Continue with Apple" on
// iPhone and "Continue with Google" on both, straight into a Supabase
// session with the provider's id token (supabase.auth.signInWithIdToken),
// so there is no password to make up or forget. Both need native modules
// (expo-apple-authentication, @react-native-google-signin/google-signin),
// so they appear from the store build that carries them; in older builds
// and on the web the buttons stay hidden.
import { Platform } from "react-native";
import { supabase } from "@/lib/supabase/client";
import { trackEvent } from "@/lib/analytics";
import * as Application from "expo-application";
import { APP_WEBSITE } from "@/lib/appVariant";
import { GOOGLE_IOS_CLIENT_ID, GOOGLE_WEB_CLIENT_ID } from "./oauthIds";

type AppleModule = typeof import("expo-apple-authentication");
type GoogleModule = typeof import("@react-native-google-signin/google-signin");

function load<T>(get: () => T): T | null {
  try {
    return get();
  } catch {
    return null;
  }
}

// eslint-disable-next-line @typescript-eslint/no-require-imports
const apple = (): AppleModule | null => (Platform.OS === "ios" ? load(() => require("expo-apple-authentication") as AppleModule) : null);
// Google needs its web client id on both phones (Supabase checks the sign-in
// against it), and on iPhone the iOS client id too (its URL scheme is how
// Google hands the sign-in back; without it the button would fail). Android's
// own client id is matched by Google from the package name and signing key.
const GOOGLE_READY = !!GOOGLE_WEB_CLIENT_ID && (Platform.OS === "android" || (Platform.OS === "ios" && !!GOOGLE_IOS_CLIENT_ID));
// eslint-disable-next-line @typescript-eslint/no-require-imports
const google = (): GoogleModule | null => (GOOGLE_READY ? load(() => require("@react-native-google-signin/google-signin") as GoogleModule) : null);

export async function appleSignInAvailable(): Promise<boolean> {
  const m = apple();
  if (!m) return false;
  try {
    return await m.isAvailableAsync();
  } catch {
    return false;
  }
}

export function googleSignInAvailable(): boolean {
  return !!google();
}

export type SocialResult = { ok: true } | { ok: false; cancelled?: boolean; message?: string };

export async function signInWithApple(): Promise<SocialResult> {
  const m = apple();
  if (!m) return { ok: false, message: "Sign in with Apple needs the latest version of the app." };
  try {
    const cred = await m.signInAsync({
      requestedScopes: [m.AppleAuthenticationScope.FULL_NAME, m.AppleAuthenticationScope.EMAIL],
    });
    if (!cred.identityToken) return { ok: false, message: "Apple didn't send a sign-in. Please try again." };
    const { error } = await supabase.auth.signInWithIdToken({ provider: "apple", token: cred.identityToken });
    if (error) return { ok: false, message: error.message };
    // Apple only shares the name the first time: keep it for the welcome email.
    const first = cred.fullName?.givenName;
    if (first) void supabase.auth.updateUser({ data: { first_name: first } });
    trackEvent("signin_social", { provider: "apple" });
    void keepAppleToken(cred.authorizationCode);
    return { ok: true };
  } catch (e) {
    const code = (e as { code?: string })?.code ?? "";
    if (code === "ERR_REQUEST_CANCELED") return { ok: false, cancelled: true };
    return { ok: false, message: "Sign in with Apple didn't work. Please try again." };
  }
}

// Apple asks that deleting an account also revokes its Sign in with Apple
// token (guideline 5.1.1(v)). Only Apple's servers can do that, with a
// token the website gets by trading in this one-time code, so the code is
// handed to the website right after sign-in (lengo:
// /api/mobile/apple/signin). Quiet on purpose: it never holds up or fails
// the sign-in, and Apple issues a fresh code at the next sign-in.
async function keepAppleToken(authorizationCode: string | null | undefined): Promise<void> {
  if (!authorizationCode) return;
  try {
    const { data } = await supabase.auth.getSession();
    const token = data.session?.access_token;
    if (!token) return;
    await fetch(`${APP_WEBSITE}/api/mobile/apple/signin`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ authorizationCode, clientId: Application.applicationId }),
    });
  } catch {
    // Offline or the website is down: the next sign-in sends a new code.
  }
}

let configured = false;

export async function signInWithGoogle(): Promise<SocialResult> {
  const m = google();
  if (!m) return { ok: false, message: "Google sign-in needs the latest version of the app." };
  const { GoogleSignin, isSuccessResponse, isErrorWithCode, statusCodes } = m;
  try {
    if (!configured) {
      GoogleSignin.configure({ webClientId: GOOGLE_WEB_CLIENT_ID, iosClientId: GOOGLE_IOS_CLIENT_ID || undefined });
      configured = true;
    }
    if (Platform.OS === "android") await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
    const res = await GoogleSignin.signIn();
    if (!isSuccessResponse(res)) return { ok: false, cancelled: true };
    const token = res.data.idToken;
    if (!token) return { ok: false, message: "Google didn't send a sign-in. Please try again." };
    const { error } = await supabase.auth.signInWithIdToken({ provider: "google", token });
    if (error) return { ok: false, message: error.message };
    const first = res.data.user.givenName;
    if (first) void supabase.auth.updateUser({ data: { first_name: first } });
    trackEvent("signin_social", { provider: "google" });
    return { ok: true };
  } catch (e) {
    if (isErrorWithCode(e) && (e.code === statusCodes.SIGN_IN_CANCELLED || e.code === statusCodes.IN_PROGRESS)) return { ok: false, cancelled: true };
    return { ok: false, message: "Google sign-in didn't work. Please try again." };
  }
}
