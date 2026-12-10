import { useEffect, useState } from "react";
import { View, Text, Pressable, StyleSheet, ScrollView, ActivityIndicator } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { AuthStackParamList } from "@/navigation/types";
import { cardShadow, colors, fonts } from "@/ui/theme";
import { Icon } from "@/ui/Icon";
import GlowBackground from "@/ui/GlowBackground";
import AuthBrand, { authStyles } from "@/ui/AuthBrand";
import { requiredLessons } from "@/lib/lessons/levels";
import { LESSON_SOURCES } from "@/lib/lessons/registry";
import { loadNewCourse, openingStepOf } from "@/lib/lessons/newCourse";
import { IS_LANGUAGES_APP } from "@/lib/appVariant";
import { trackEvent } from "@/lib/analytics";

type Props = NativeStackScreenProps<AuthStackParamList, "Welcome">;

// The first screen a signed-out person sees (app review 2026-12-10). It
// used to be the log-in form, with the free first lesson tucked under it,
// so most new people met email and password boxes first. Now the big
// button starts a lesson (Spanish: the new course's short opening lesson,
// no account needed; Deep End: sign-up first, since its lessons need an
// account) and logging in is the smaller second choice.
export default function WelcomeScreen({ navigation }: Props) {
  const [opening, setOpening] = useState(false);

  // Fetch the course outline early so "Start" opens at once.
  useEffect(() => {
    if (!IS_LANGUAGES_APP) void loadNewCourse().catch(() => null);
  }, []);

  async function start() {
    if (opening) return;
    trackEvent("welcome_start", { app: IS_LANGUAGES_APP ? "languages" : "spanish" });
    if (IS_LANGUAGES_APP) {
      navigation.navigate("Signup");
      return;
    }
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

  return (
    <View style={authStyles.flex}>
      <GlowBackground />
      <ScrollView contentContainerStyle={authStyles.container}>
        <AuthBrand tagline={IS_LANGUAGES_APP ? "Learn a language for real." : "Learn Spanish for real."} />

        <Pressable
          style={({ pressed }) => [s.startCard, pressed && authStyles.buttonPressed]}
          onPress={() => void start()}
          accessibilityRole="button"
          accessibilityLabel={IS_LANGUAGES_APP ? "Get started" : "Start your first lesson"}
        >
          <View pointerEvents="none" style={s.glowA} />
          <View pointerEvents="none" style={s.glowB} />
          <Text style={s.kicker}>{IS_LANGUAGES_APP ? "New here?" : "New to Spanish?"}</Text>
          <Text style={s.title}>{IS_LANGUAGES_APP ? "Pick a language and start" : "Start your first lesson"}</Text>
          <Text style={s.sub}>
            {IS_LANGUAGES_APP ? "Make a free account, then your first lesson." : "About 5 minutes. No account needed."}
          </Text>
          <View style={s.cta}>
            {opening ? <ActivityIndicator color={colors.ink} /> : <Text style={s.ctaText}>Start</Text>}
            {!opening && <Icon name="arrow" size={16} color={colors.ink} strokeWidth={2.2} />}
          </View>
        </Pressable>

        <Pressable
          style={({ pressed }) => [s.loginBtn, pressed && authStyles.buttonPressed]}
          onPress={() => navigation.navigate("Login")}
          accessibilityRole="button"
        >
          <Text style={s.loginText}>I already have an account</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const FIRST_LESSON_SLUG = requiredLessons(LESSON_SOURCES.a1.lessons)[0]?.slug ?? "greetings-pronouns-ser-1";

const s = StyleSheet.create({
  startCard: {
    borderRadius: 24,
    padding: 24,
    backgroundColor: colors.foreground,
    overflow: "hidden",
    ...cardShadow,
  },
  glowA: { position: "absolute", width: 200, height: 200, borderRadius: 100, right: -70, top: -80, backgroundColor: colors.saffron, opacity: 0.22 },
  glowB: { position: "absolute", width: 120, height: 120, borderRadius: 60, right: 60, bottom: -80, backgroundColor: "#fff", opacity: 0.06 },
  kicker: { fontSize: 12, fontWeight: "700", letterSpacing: 1, textTransform: "uppercase", color: colors.saffronSoft, opacity: 0.9 },
  title: { fontFamily: fonts.display, fontSize: 26, lineHeight: 32, color: "#fff", marginTop: 6 },
  sub: { fontSize: 14.5, color: "#FFFFFFCC", marginTop: 6 },
  cta: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 6,
    marginTop: 18,
    paddingVertical: 11,
    paddingHorizontal: 22,
    borderRadius: 999,
    backgroundColor: colors.saffron,
    minHeight: 44,
  },
  ctaText: { fontSize: 16, fontWeight: "700", color: colors.ink },
  loginBtn: {
    marginTop: 18,
    borderRadius: 999,
    paddingVertical: 15,
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#8B000033",
    backgroundColor: "#FFFFFFB3",
  },
  loginText: { color: colors.foreground, fontSize: 16, fontWeight: "700" },
});
