import { useEffect, useState } from "react";
import { ScrollView, View, Text, Pressable, StyleSheet } from "react-native";
import { openPremium, canLinkToWebPlans } from "@/lib/premium";
import { courseName } from "@/lib/courses";
import type { CourseId } from "@/lib/courses";
import { APP_WEBSITE, IS_LANGUAGES_APP } from "@/lib/appVariant";
import ApplePlans from "./ApplePlans";
import { STORE_IAP } from "@/lib/applePurchases";
import { trackEvent } from "@/lib/analytics";
import { useAuth } from "@/lib/auth/AuthContext";
import { cardShadow, colors, fonts } from "@/ui/theme";
import { Icon } from "@/ui/Icon";

// Shown in place of a lesson or study tool the learner's plan doesn't
// open. Since the app review (2026-12-10) it is a real paywall: what the
// plan opens, then the plans (Apple's on iPhone, yearly first with its
// saving), then the website link where the store allows one. Each showing
// logs "paywall_view" so we can see how many learners reach it.
// Plain list of what's inside, no marketing phrases (site-copy-style).
const SPANISH_INCLUDES = [
  "Every lesson, from beginner to fluent",
  "Talk with Luz, any time",
  "Stories and news at your level",
  "Grammar guides, verb tables and flashcards",
];
const EXAM_COURSES = new Set<CourseId>(["fr", "de", "pt", "ko", "it"]);
const COURSE_INCLUDES = (course: CourseId, language: string) => [
  `Every ${language} lesson, from beginner to mastery`,
  "Stories at your level",
  "Grammar guides and flashcards",
  ...(EXAM_COURSES.has(course) ? ["Exam practice"] : []),
];

export default function PlanLock({
  title,
  course,
  kind = "lesson",
}: {
  title?: string;
  course: CourseId;
  kind?: "lesson" | "tool";
}) {
  const [opening, setOpening] = useState(false);
  const { schoolStudent, seatLevelCap, lessonsCourses } = useAuth();
  // A company pilot's level cap is why this is locked (the course itself is open).
  const capped = kind === "lesson" && !!seatLevelCap && (lessonsCourses === "all" || lessonsCourses.includes(course));
  const language = courseName(course);
  const includes = course === "es" ? SPANISH_INCLUDES : COURSE_INCLUDES(course, language);
  const planName = STORE_IAP || IS_LANGUAGES_APP ? `${language} Premium` : `Focused Lessons for ${language}`;

  useEffect(() => {
    if (!schoolStudent) trackEvent("paywall_view", { course, kind, title: title?.slice(0, 80) ?? null });
  }, [course, kind, title, schoolStudent]);

  // Deep End for Schools: the school pays, so a student is never shown
  // plans, prices or a link to buy (the website's school mode).
  if (schoolStudent) {
    return (
      <ScrollView style={s.scroll} contentContainerStyle={s.wrap}>
        <View style={s.card}>
          <Text style={s.kicker}>School account</Text>
          <Text style={s.title}>{title ?? "This isn't open right now"}</Text>
          <Text style={s.body}>
            This isn't part of your school account, or your school's access has ended. Your teacher can help.
          </Text>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={s.scroll} contentContainerStyle={s.wrap}>
      <View style={s.card}>
        <Text style={s.kicker}>{title ? (kind === "lesson" ? "Next lesson" : "Study tool") : planName}</Text>
        <Text style={s.title}>{title ?? `Keep going with ${language}`}</Text>
        <Text style={s.body}>
          {capped
            ? `Your company's pilot opens lessons up to level ${seatLevelCap!.replace(/^en-/, "").toUpperCase()}. Your own ${planName} opens the rest:`
            : `${kind === "lesson" ? `This lesson is part of ${planName}.` : `This comes with ${planName}.`} It opens:`}
        </Text>
        <View style={s.list}>
          {includes.map((line) => (
            <View key={line} style={s.row}>
              <View style={s.tick}>
                <Icon name="check" size={13} color="#fff" strokeWidth={3} />
              </View>
              <Text style={s.rowText}>{line}</Text>
            </View>
          ))}
        </View>
      </View>

      {STORE_IAP ? <ApplePlans course={course} /> : null}
      {canLinkToWebPlans() ? (
        <>
          <Pressable accessibilityLabel={`${opening ? "Opening…" : STORE_IAP ? "Or buy on the website" : "See plans"}`}
            style={[s.btn, STORE_IAP && s.btnQuiet, opening && s.btnDisabled]}
            disabled={opening}
            accessibilityRole="button"
            onPress={async () => {
              setOpening(true);
              trackEvent("paywall_web_link", { course });
              await openPremium();
              setOpening(false);
            }}
          >
            <Text style={[s.btnText, STORE_IAP && s.btnTextQuiet]}>{opening ? "Opening…" : STORE_IAP ? "Or buy on the website" : "See plans"}</Text>
          </Pressable>
          <Text style={s.note}>Opens {APP_WEBSITE.replace("https://", "")} in your browser, already signed in.</Text>
        </>
      ) : null}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: colors.background },
  wrap: { flexGrow: 1, alignItems: "center", justifyContent: "center", padding: 22, gap: 18 },
  card: { width: "100%", maxWidth: 380, backgroundColor: colors.foreground, borderRadius: 22, padding: 22, ...cardShadow },
  kicker: { fontSize: 11.5, fontWeight: "700", letterSpacing: 1, textTransform: "uppercase", color: colors.saffronSoft },
  title: { fontFamily: fonts.display, fontSize: 24, lineHeight: 30, color: "#fff", marginTop: 4 },
  body: { fontSize: 14.5, color: "#FFFFFFCC", lineHeight: 21, marginTop: 8 },
  list: { marginTop: 12, gap: 9 },
  row: { flexDirection: "row", alignItems: "center", gap: 10 },
  tick: { width: 22, height: 22, borderRadius: 11, backgroundColor: colors.saffron, alignItems: "center", justifyContent: "center" },
  rowText: { flex: 1, fontSize: 15, color: "#fff", lineHeight: 20 },
  btn: { backgroundColor: colors.foreground, borderRadius: 999, paddingVertical: 14, paddingHorizontal: 28 },
  btnQuiet: { backgroundColor: "transparent", borderWidth: 1.5, borderColor: "#8B000033" },
  btnDisabled: { opacity: 0.6 },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  btnTextQuiet: { color: colors.foreground },
  note: { fontSize: 12, color: "#666", textAlign: "center", maxWidth: 340 },
});
