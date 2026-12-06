import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { AuthStackParamList } from "@/navigation/types";
import { mottoStyle, wordmarkText } from "@/ui/theme";
import { trackEvent } from "@/lib/analytics";
import { supabase } from "@/lib/supabase/client";
import { APP_NAME, IS_LANGUAGES_APP } from "@/lib/appVariant";

type Props = NativeStackScreenProps<AuthStackParamList, "Signup">;

// The website sends the one-time welcome email (its
// src/lib/welcomeEmail.ts); it accepts this session's access token as a
// bearer token, same as /api/translate.
const WELCOME_EMAIL_API_URL = "https://deependspanish.com/api/auth/welcome-email";

// Same Supabase project/account as the web app and LoginScreen --
// supabase.auth.signUp creates the user and (depending on the project's
// email-confirmation setting) either signs them straight in or leaves
// them to confirm via email first, in which case we tell them to check
// their inbox and drop them back on Login.
export default function SignupScreen({ navigation }: Props) {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [checkEmail, setCheckEmail] = useState(false);

  async function handleSubmit() {
    setError(null);
    if (password !== confirmPassword) {
      setError("Passwords don't match.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setSubmitting(true);
    // first_name is optional; it personalizes the welcome email.
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: firstName.trim() ? { data: { first_name: firstName.trim() } } : undefined,
    });
    setSubmitting(false);
    if (error) {
      setError(error.message);
      return;
    }
    // Fire-and-forget: never hold up signup on it. Without a session
    // (email confirmation on) the website's hourly run sends it instead.
    if (!error) trackEvent("signup_completed", { emailConfirmationRequired: !data.session });
    if (data.session) {
      fetch(WELCOME_EMAIL_API_URL, {
        method: "POST",
        headers: { Authorization: `Bearer ${data.session.access_token}` },
      }).catch(() => {});
    }
    // If email confirmation is required, signUp succeeds but returns no
    // session -- AuthProvider won't see a session change, so tell the
    // user to confirm and send them back to Login. If confirmation is
    // off, a session comes back immediately and AuthProvider's
    // onAuthStateChange picks it up on its own, same as LoginScreen.
    if (!data.session) {
      setCheckEmail(true);
    }
  }

  if (checkEmail) {
    return (
      <View style={styles.container}>
        <View style={styles.brand}>
          <Text style={[styles.wordmark, APP_NAME.length > 10 && styles.wordmarkLong]}>{wordmarkText(APP_NAME)}</Text>
        </View>
        <Text style={styles.confirmTitle}>Check your email</Text>
        <Text style={styles.confirmBody}>
          We sent a confirmation link to {email}. Tap it, then come back and log in.
        </Text>
        <Pressable style={styles.button} onPress={() => navigation.navigate("Login")}>
          <Text style={styles.buttonText}>Back to log in</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <View style={styles.container}>
        <View style={styles.brand}>
          <Text style={[styles.wordmark, APP_NAME.length > 10 && styles.wordmarkLong]}>{wordmarkText(APP_NAME)}</Text>
          <Text style={styles.motto}>Jump in.</Text>
          <Text style={styles.tagline}>Create an account to get started.</Text>
        </View>

        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="First name (optional)"
            placeholderTextColor="#2A151355"
            autoCapitalize="words"
            autoComplete="given-name"
            maxLength={40}
            value={firstName}
            onChangeText={setFirstName}
          />
          <TextInput
            style={styles.input}
            placeholder="you@example.com"
            placeholderTextColor="#2A151355"
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#2A151355"
            autoComplete="new-password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
          <TextInput
            style={styles.input}
            placeholder="Confirm password"
            placeholderTextColor="#2A151355"
            autoComplete="new-password"
            secureTextEntry
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />
          {error ? <Text style={styles.error}>{error}</Text> : null}
          <Pressable
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
              submitting && styles.buttonDisabled,
            ]}
            onPress={handleSubmit}
            disabled={submitting || !email || !password || !confirmPassword}
          >
            {submitting ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Sign up</Text>
            )}
          </Pressable>
        </View>

        <Pressable onPress={() => navigation.navigate("Login")}>
          <Text style={styles.footer}>Already have an account? Log in</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: "#FAF7F2" },
  container: { flex: 1, justifyContent: "center", paddingHorizontal: 28 },
  brand: { alignItems: "center", marginBottom: 40 },
  // Pacifico's script letters swing past the edges of the box iOS measures
  // for them, which clipped the tail of the final "d". The side padding and
  // taller line give the glyphs room to draw.
  wordmark: {
    fontFamily: "Pacifico_400Regular",
    fontSize: 44,
    lineHeight: 80,
    paddingHorizontal: 18,
    paddingBottom: 4,
    color: "#8B0000",
  },
  // "Deep End Languages" is longer: smaller, so it fits one line on a phone.
  wordmarkLong: { fontSize: 30, lineHeight: 64, paddingHorizontal: 8 },
  // The Deep End motto, set like the QR sticker (theme.ts mottoStyle).
  motto: { ...mottoStyle, marginTop: -6 },
  tagline: { fontSize: 14, color: "#2A151399", marginTop: 6 },
  form: { gap: 14 },
  input: {
    borderWidth: 1,
    borderColor: "#2A151322",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: "#2A1513",
    backgroundColor: "#fff",
  },
  error: { color: "#dc2626", fontSize: 14 },
  button: {
    backgroundColor: "#8B0000",
    borderRadius: 999,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 6,
  },
  buttonPressed: { opacity: 0.9 },
  buttonDisabled: { opacity: 0.6 },
  buttonText: { color: "#fff", fontWeight: "600", fontSize: 16 },
  footer: { textAlign: "center", color: "#8B0000", fontSize: 13, marginTop: 28, fontWeight: "600" },
  confirmTitle: { fontSize: 20, fontWeight: "800", color: "#2A1513", textAlign: "center", marginBottom: 10 },
  confirmBody: { fontSize: 14, color: "#2A151399", textAlign: "center", lineHeight: 20, marginBottom: 24 },
});
