import { useState } from "react";
import SocialSignIn from "@/components/SocialSignIn";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { AuthStackParamList } from "@/navigation/types";
import GlowBackground from "@/ui/GlowBackground";
import AuthBrand, { authStyles } from "@/ui/AuthBrand";
import { supabase } from "@/lib/supabase/client";
import { APP_WEBSITE, IS_LANGUAGES_APP } from "@/lib/appVariant";

type Props = NativeStackScreenProps<AuthStackParamList, "Login">;

// Mobile port of the web app's /login page. Same call
// (supabase.auth.signInWithPassword) and the same account -- logging in
// here and on deependspanish.com just authenticate the same Supabase user
// through two different session stores (AsyncStorage vs. cookies).
export default function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [resetNote, setResetNote] = useState<string | null>(null);
  const [resetting, setResetting] = useState(false);
  // Deep End for Schools: a student has no email, and signs in with the
  // class code, username and password their teacher gave them (the same
  // three boxes as the website's school login).
  const [school, setSchool] = useState(false);
  const [classCode, setClassCode] = useState("");
  const [username, setUsername] = useState("");

  async function handleSchoolSubmit() {
    setError(null);
    setResetNote(null);
    setSubmitting(true);
    try {
      // The website finds the student's hidden sign-in address and answers
      // with a session (lengo: /api/mobile/schools/login).
      const res = await fetch(`${APP_WEBSITE}/api/mobile/schools/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: classCode.trim(), username: username.trim(), password }),
      });
      const json = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        access_token?: string;
        refresh_token?: string;
      } | null;
      if (!res.ok || !json?.ok || !json.access_token || !json.refresh_token) {
        setError(
          json?.error ??
            (res.status === 404
              ? "School login isn't ready in the app yet. For now, sign in on the website."
              : "We couldn't sign you in. Check your connection and try again.")
        );
        return;
      }
      const { error } = await supabase.auth.setSession({ access_token: json.access_token, refresh_token: json.refresh_token });
      if (error) setError("We couldn't sign you in. Please try again.");
    } catch {
      setError("We couldn't reach Deep End. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  // Forgot password (app review 2026-12-10: the app had no way back in).
  // Sends the same email as the website's /forgot-password; its link opens
  // the website's /reset-password page, then the person logs in here.
  async function forgotPassword() {
    if (resetting) return;
    setError(null);
    setResetNote(null);
    const address = email.trim();
    if (!/^\S+@\S+\.\S+$/.test(address)) {
      setError("Type your email address above, then tap “Forgot password?” again.");
      return;
    }
    setResetting(true);
    const { error } = await supabase.auth.resetPasswordForEmail(address, { redirectTo: `${APP_WEBSITE}/reset-password` });
    setResetting(false);
    if (error) setError(error.message);
    else setResetNote(`We sent a link to ${address}. Open it to choose a new password, then log in here.`);
  }

  async function handleSubmit() {
    setError(null);
    setSubmitting(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setSubmitting(false);
    if (error) setError(error.message);
    // On success, AuthProvider's onAuthStateChange picks up the new
    // session and RootNavigator swaps to the app stack automatically.
  }

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <GlowBackground />
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <AuthBrand tagline={school ? "Log in with your class code." : "Log in to keep going."} />

        {school ? (
          <View style={styles.form}>
            <TextInput
              style={styles.input}
              placeholder="Class code"
              placeholderTextColor="#2A151355"
              accessibilityLabel="Class code"
              autoCapitalize="characters"
              autoCorrect={false}
              value={classCode}
              onChangeText={setClassCode}
            />
            <TextInput
              style={styles.input}
              placeholder="Username"
              placeholderTextColor="#2A151355"
              accessibilityLabel="Username"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="username"
              value={username}
              onChangeText={setUsername}
            />
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="#2A151355"
              accessibilityLabel="Password"
              autoComplete="current-password"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
            {error ? <Text style={styles.error}>{error}</Text> : null}
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Log in to my class"
              style={({ pressed }) => [styles.button, pressed && styles.buttonPressed, submitting && styles.buttonDisabled]}
              onPress={() => void handleSchoolSubmit()}
              disabled={submitting || !classCode.trim() || !username.trim() || !password}
            >
              {submitting ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Log in</Text>}
            </Pressable>
            <Text style={styles.schoolHint}>Your teacher has your class code, username and password.</Text>
          </View>
        ) : (
        <View style={styles.form}>
          <SocialSignIn mode="login" onError={setError} />
          <TextInput
            style={styles.input}
            placeholder="you@example.com"
            placeholderTextColor="#2A151355"
            accessibilityLabel="Email"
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
            autoComplete="current-password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
          {error ? <Text style={styles.error}>{error}</Text> : null}
          {resetNote ? <Text style={styles.note}>{resetNote}</Text> : null}
          <Pressable accessibilityLabel={submitting ? "Logging in" : "Log in"} accessibilityRole="button"
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
              submitting && styles.buttonDisabled,
            ]}
            onPress={handleSubmit}
            disabled={submitting || !email || !password}
          >
            {submitting ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Log in</Text>
            )}
          </Pressable>
        </View>
        )}

        {!school && (
          <Pressable accessibilityLabel={`${resetting ? "Sending…" : "Forgot password?"}`} onPress={() => void forgotPassword()} hitSlop={8} disabled={resetting} accessibilityRole="button">
            <Text style={styles.forgot}>{resetting ? "Sending…" : "Forgot password?"}</Text>
          </Pressable>
        )}
        {!IS_LANGUAGES_APP && (
          <Pressable accessibilityLabel={`${school ? "Log in with email instead" : "School login (class code)"}`}
            accessibilityRole="button"
            hitSlop={8}
            onPress={() => {
              setError(null);
              setResetNote(null);
              setPassword("");
              setSchool((v) => !v);
            }}
          >
            <Text style={styles.forgot}>{school ? "Log in with email instead" : "School login (class code)"}</Text>
          </Pressable>
        )}
        {!school && (
          <Pressable accessibilityLabel="Don't have an account? Sign up" accessibilityRole="button" onPress={() => navigation.navigate("Signup")} hitSlop={8}>
            <Text style={styles.footer}>Don't have an account? Sign up</Text>
          </Pressable>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  ...authStyles,
  forgot: { textAlign: "center", color: authStyles.footer.color, fontSize: 14, marginTop: 18, fontWeight: "600" },
  note: { color: "#166534", fontSize: 14, lineHeight: 20 },
  schoolHint: { color: authStyles.footer.color, fontSize: 13, lineHeight: 18, textAlign: "center" },
});
