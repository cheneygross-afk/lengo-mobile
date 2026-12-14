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
import { colors, fonts } from "@/ui/theme";
import GlowBackground from "@/ui/GlowBackground";
import AuthBrand, { authStyles } from "@/ui/AuthBrand";
import { trackEvent } from "@/lib/analytics";
import { supabase } from "@/lib/supabase/client";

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
      <View style={[styles.flex, styles.container]}>
        <GlowBackground />
        <AuthBrand tagline="One more step." />
        <Text style={styles.confirmTitle}>Check your email</Text>
        <Text style={styles.confirmBody}>
          We sent a confirmation link to {email}. Tap it, then come back and log in.
        </Text>
        <Pressable accessibilityLabel="Back to log in" accessibilityRole="button" style={styles.button} onPress={() => navigation.navigate("Login")}>
          <Text style={styles.buttonText}>Back to log in</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <GlowBackground />
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <AuthBrand tagline="Create an account to get started." />

        <View style={styles.form}>
          <SocialSignIn mode="signup" onError={setError} />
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
          <Pressable accessibilityLabel={submitting ? "Signing up" : "Sign up"} accessibilityRole="button"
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

        <Pressable accessibilityLabel="Already have an account? Log in" accessibilityRole="button" onPress={() => navigation.navigate("Login")} hitSlop={8}>
          <Text style={styles.footer}>Already have an account? Log in</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  ...authStyles,
  confirmTitle: { fontFamily: fonts.display, fontSize: 24, color: colors.ink, textAlign: "center", marginBottom: 10 },
  confirmBody: { fontSize: 15, color: colors.inkSoft, textAlign: "center", lineHeight: 22, marginBottom: 24 },
});
