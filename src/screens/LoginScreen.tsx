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
import { APP_WEBSITE } from "@/lib/appVariant";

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
        <AuthBrand tagline="Log in to keep going." />

        <View style={styles.form}>
          <SocialSignIn mode="login" onError={setError} />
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
            autoComplete="current-password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
          {error ? <Text style={styles.error}>{error}</Text> : null}
          {resetNote ? <Text style={styles.note}>{resetNote}</Text> : null}
          <Pressable accessibilityRole="button"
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

        <Pressable onPress={() => void forgotPassword()} hitSlop={8} disabled={resetting} accessibilityRole="button">
          <Text style={styles.forgot}>{resetting ? "Sending…" : "Forgot password?"}</Text>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={() => navigation.navigate("Signup")} hitSlop={8}>
          <Text style={styles.footer}>Don't have an account? Sign up</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  ...authStyles,
  forgot: { textAlign: "center", color: authStyles.footer.color, fontSize: 14, marginTop: 18, fontWeight: "600" },
  note: { color: "#166534", fontSize: 14, lineHeight: 20 },
});
