import { useEffect, useState } from "react";
import { View, Text, Pressable, StyleSheet, ScrollView, ActivityIndicator } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { AuthStackParamList } from "@/navigation/types";
import { cardShadow, colors, fonts } from "@/ui/theme";
import { Icon } from "@/ui/Icon";
import GlowBackground from "@/ui/GlowBackground";
import AuthBrand, { authStyles } from "@/ui/AuthBrand";
import { keptCourse, loadNewCourse, openingStepOf } from "@/lib/lessons/newCourse";
import { APP_COURSES, IS_LANGUAGES_APP } from "@/lib/appVariant";
import { courseName, type CourseId } from "@/lib/courses";
import { loadCourseNext, type LazyCourse } from "@/lib/lessons/courseNext";
import { writeJSON } from "@/lib/storage/asyncStore";
import { trackEvent } from "@/lib/analytics";

type Props = NativeStackScreenProps<AuthStackParamList, "Welcome">;

// The first screen a signed-out person sees (app review 2026-12-10). It
// used to be the log-in form, with the free first lesson tucked under it,
// so most new people met email and password boxes first. Now the big
// button starts a lesson with no account (Spanish: the new course's short
// opening lesson; Deep End: pick a language, then its first lesson) and
// logging in is the smaller second choice.
export default function WelcomeScreen({ navigation }: Props) {
  const [opening, setOpening] = useState(false);
  // Deep End: the language list is showing (after Start).
  const [picking, setPicking] = useState(false);
  const [failed, setFailed] = useState(false);

  // Fetch the course outline early so "Start" opens at once.
  useEffect(() => {
    if (!IS_LANGUAGES_APP) void loadNewCourse().catch(() => null);
  }, []);

  async function start() {
    if (opening) return;
    trackEvent("welcome_start", { app: IS_LANGUAGES_APP ? "languages" : "spanish" });
    if (IS_LANGUAGES_APP) {
      setPicking(true);
      return;
    }
    setOpening(true);
    setFailed(false);
    // The website's outline if it answers within a few seconds, else the
    // copy on the phone (the app carries one, so a first launch with a slow
    // or missing connection still opens the course's own first lesson;
    // never the retired older course, which this used to fall back to).
    const course =
      (await Promise.race([
        loadNewCourse().catch(() => null),
        new Promise<null>((r) => setTimeout(() => r(null), 4000)),
      ])) ?? (await keptCourse().catch(() => null));
    setOpening(false);
    const step = course ? openingStepOf(course, "a1") : undefined;
    if (step) navigation.navigate("TryLesson", { slug: step.slug, levelPath: step.track, newStep: step.key });
    else setFailed(true);
  }

  // Deep End's try-out: the chosen course's first lesson, before any account.
  async function startCourse(course: CourseId) {
    if (opening) return;
    setOpening(true);
    setFailed(false);
    trackEvent("welcome_course", { course });
    // Home opens on this language after sign-up (HomeScreen's saved choice).
    void writeJSON("deepend-selected-language", course);
    const next = await loadCourseNext(course as LazyCourse, false).catch(() => null);
    setOpening(false);
    if (next) navigation.navigate("TryLesson", { slug: next.slug, levelPath: next.levelPath });
    else setFailed(true);
  }

  if (picking) {
    return (
      <View style={authStyles.flex}>
        <GlowBackground />
        <ScrollView contentContainerStyle={authStyles.container}>
          <Text style={s.pickTitle}>Which language?</Text>
          <Text style={s.pickSub}>Your first lesson is free, no account needed.</Text>
          <View style={s.pickList}>
            {APP_COURSES.map((c) => (
              <Pressable accessibilityLabel={`${courseName(c)}`}
                key={c}
                style={({ pressed }) => [s.pick, pressed && authStyles.buttonPressed]}
                onPress={() => void startCourse(c)}
                disabled={opening}
                accessibilityRole="button"
              >
                <Text style={s.pickText}>{courseName(c)}</Text>
                <Icon name="arrow" size={16} color={colors.foreground} strokeWidth={2.2} />
              </Pressable>
            ))}
          </View>
          {opening ? <ActivityIndicator style={{ marginTop: 16 }} color={colors.foreground} /> : null}
          {failed ? <Text style={s.failed}>That lesson needs an internet connection the first time. Connect and try again.</Text> : null}
          <Pressable accessibilityLabel="Back" onPress={() => setPicking(false)} hitSlop={8} accessibilityRole="button">
            <Text style={authStyles.footer}>Back</Text>
          </Pressable>
        </ScrollView>
      </View>
    );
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
          accessibilityLabel="Start your first lesson"
        >
          <View pointerEvents="none" style={s.glowA} />
          <View pointerEvents="none" style={s.glowB} />
          <Text style={s.kicker}>{IS_LANGUAGES_APP ? "New here?" : "New to Spanish?"}</Text>
          <Text style={s.title}>Start your first lesson</Text>
          <Text style={s.sub}>{IS_LANGUAGES_APP ? "Pick a language. No account needed." : "About 5 minutes. No account needed."}</Text>
          <View style={s.cta}>
            {opening ? <ActivityIndicator color={colors.ink} /> : <Text style={s.ctaText}>Start</Text>}
            {!opening && <Icon name="arrow" size={16} color={colors.ink} strokeWidth={2.2} />}
          </View>
        </Pressable>
        {failed ? <Text style={s.failed}>Can&apos;t reach your lessons. Check your connection and try again.</Text> : null}

        <Pressable accessibilityLabel="I already have an account"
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
  failed: { marginTop: 12, fontSize: 14, lineHeight: 20, color: colors.inkSoft, textAlign: "center" },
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
  pickTitle: { fontFamily: fonts.display, fontSize: 30, color: colors.ink, textAlign: "center" },
  pickSub: { fontSize: 15, color: colors.inkSoft, textAlign: "center", marginTop: 6, marginBottom: 20 },
  pickList: { gap: 10 },
  pick: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 20,
    ...cardShadow,
  },
  pickText: { fontSize: 17, fontWeight: "700", color: colors.ink },
  failed: { color: "#b91c1c", fontSize: 14, textAlign: "center", marginTop: 14 },
});
