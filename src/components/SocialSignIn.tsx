// "Continue with Apple" / "Continue with Google" above the email form on
// Log in and Sign up (see lib/auth/socialSignIn.ts). Shows nothing when
// neither is available in this build. Apple's button is Apple's own, as
// its guidelines ask.
import { useEffect, useState } from "react";
import { View, Text, Pressable, StyleSheet, Platform } from "react-native";
import { appleSignInAvailable, googleSignInAvailable, signInWithApple, signInWithGoogle, type SocialResult } from "@/lib/auth/socialSignIn";

type AppleModule = typeof import("expo-apple-authentication");

export default function SocialSignIn({ onError, mode }: { onError: (message: string | null) => void; mode: "login" | "signup" }) {
  const [apple, setApple] = useState(false);
  const [google] = useState(googleSignInAvailable);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let live = true;
    void appleSignInAvailable().then((ok) => live && setApple(ok));
    return () => {
      live = false;
    };
  }, []);

  if (!apple && !google) return null;

  async function run(go: () => Promise<SocialResult>) {
    if (busy) return;
    onError(null);
    setBusy(true);
    const r = await go();
    setBusy(false);
    // On success AuthProvider sees the new session and opens the app.
    if (!r.ok && !r.cancelled && r.message) onError(r.message);
  }

  let AppleButton: AppleModule["AppleAuthenticationButton"] | null = null;
  let appleMod: AppleModule | null = null;
  if (apple && Platform.OS === "ios") {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    appleMod = require("expo-apple-authentication") as AppleModule;
    AppleButton = appleMod.AppleAuthenticationButton;
  }

  return (
    <View style={s.wrap}>
      {AppleButton && appleMod && (
        <AppleButton
          buttonType={mode === "signup" ? appleMod.AppleAuthenticationButtonType.SIGN_UP : appleMod.AppleAuthenticationButtonType.CONTINUE}
          buttonStyle={appleMod.AppleAuthenticationButtonStyle.BLACK}
          cornerRadius={999}
          style={s.apple}
          onPress={() => void run(signInWithApple)}
        />
      )}
      {google && (
        <Pressable accessibilityLabel="G, Continue with Google" accessibilityRole="button" style={[s.google, busy && s.busy]} onPress={() => void run(signInWithGoogle)} disabled={busy}>
          <Text style={s.gMark}>G</Text>
          <Text style={s.googleText}>Continue with Google</Text>
        </Pressable>
      )}
      <View style={s.orRow}>
        <View style={s.line} />
        <Text style={s.or}>or with email</Text>
        <View style={s.line} />
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  wrap: { gap: 10, marginBottom: 6 },
  apple: { height: 50, width: "100%" },
  google: {
    height: 50,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: "#2A151330",
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  busy: { opacity: 0.6 },
  gMark: { fontSize: 18, fontWeight: "800", color: "#4285F4" },
  googleText: { fontSize: 16, fontWeight: "600", color: "#2A1513" },
  orRow: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 4 },
  line: { flex: 1, height: 1, backgroundColor: "#2A151320" },
  or: { fontSize: 13, color: "#2A151380" },
});
