import { useEffect, useState } from "react";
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
import { cardShadow, colors, fonts } from "@/ui/theme";
import { Icon } from "@/ui/Icon";
import GlowBackground from "@/ui/GlowBackground";
import AuthBrand, { authStyles } from "@/ui/AuthBrand";
import { requiredLessons } from "@/lib/lessons/levels";
import { LESSON_SOURCES } from "@/lib/lessons/registry";
import { loadNewCourse, openingStepOf } from "@/lib/lessons/newCourse";
import { supabase } from "@/lib/supabase/client";
import { IS_LANGUAGES_APP } from "@/lib/appVariant";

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
  const [opening, setOpening] = useState(false);

  // Fetch the course outline early so "Try your first lesson" opens at once.
  useEffect(() => {
    if (!IS_LANGUAGES_APP) void loadNewCourse().catch(() => null);
  }, []);

  // The try-out lesson is the new course's short opening lesson (10
  // questions, can't be failed), the same one a new account starts with.
  // Before 2026-12-04 it was the old course's lesson 1 (about 30 minutes,
  // with a pass mark), and nearly every guest quit it partway.
  async function tryFirstLesson() {
    if (opening) return;
    setOpening(true);
    const course = await Promise.race([
      loadNewCourse().catch(() => null),
      new Promise<null>((r) => setTimeout(() => r(null), 4000)),
    ]);
    setOpening(false);
    const step = course?.live ? openingStepOf(course, "a1") : undefined;
    if (step) navigation.navigate("TryLesson", { slug: step.slug, levelPath: step.track, newStep: step.key });
    else navigation.navigate("TryLesson", { slug: FIRST_LESSON_SLUG });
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
          <Pressable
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

        <Pressable onPress={() => navigation.navigate("Signup")} hitSlop={8}>
          <Text style={styles.footer}>Don't have an account? Sign up</Text>
        </Pressable>
        {/* New here: the first lesson right away, account after (TryLesson).
            Spanish only for now: its first lesson ships inside the app.
            Drawn like Home's deep-red "Continue" card. */}
        {!IS_LANGUAGES_APP && <Pressable
          style={({ pressed }) => [styles.tryCard, pressed && styles.buttonPressed]}
          onPress={() => void tryFirstLesson()}
          accessibilityRole="button"
        >
          <View pointerEvents="none" style={styles.tryGlowA} />
          <View pointerEvents="none" style={styles.tryGlowB} />
          <Text style={styles.tryKicker}>New to Spanish?</Text>
          <Text style={styles.tryTitle}>Try your first lesson free</Text>
          <Text style={styles.trySub}>About 5 minutes, no account needed.</Text>
          <View style={styles.tryCta}>
            {opening ? <ActivityIndicator color={colors.ink} /> : <Text style={styles.tryCtaText}>Start</Text>}
            {!opening && <Icon name="arrow" size={16} color={colors.ink} strokeWidth={2.2} />}
          </View>
        </Pressable>}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const FIRST_LESSON_SLUG = requiredLessons(LESSON_SOURCES.a1.lessons)[0]?.slug ?? "greetings-pronouns-ser-1";

const styles = StyleSheet.create({
  ...authStyles,
  tryCard: {
    marginTop: 28,
    borderRadius: 22,
    padding: 20,
    backgroundColor: colors.foreground,
    overflow: "hidden",
    ...cardShadow,
  },
  tryGlowA: { position: "absolute", width: 170, height: 170, borderRadius: 85, right: -60, top: -70, backgroundColor: colors.saffron, opacity: 0.22 },
  tryGlowB: { position: "absolute", width: 110, height: 110, borderRadius: 55, right: 50, bottom: -75, backgroundColor: "#fff", opacity: 0.06 },
  tryKicker: { fontSize: 11.5, fontWeight: "700", letterSpacing: 1, textTransform: "uppercase", color: colors.saffronSoft, opacity: 0.9 },
  tryTitle: { fontFamily: fonts.display, fontSize: 22, lineHeight: 28, color: "#fff", marginTop: 4 },
  trySub: { fontSize: 13.5, color: "#FFFFFFCC", marginTop: 4 },
  tryCta: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 6,
    marginTop: 14,
    paddingVertical: 9,
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: colors.saffron,
    minHeight: 38,
  },
  tryCtaText: { fontSize: 14, fontWeight: "700", color: colors.ink },
});
