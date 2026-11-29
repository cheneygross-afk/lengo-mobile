import { useState } from "react";
import { ScrollView, Text, Pressable, StyleSheet } from "react-native";
import { openPremium, canLinkToWebPlans } from "@/lib/premium";
import { courseName } from "@/lib/courses";
import type { CourseId } from "@/lib/courses";
import { APP_WEBSITE, IS_LANGUAGES_APP } from "@/lib/appVariant";
import ApplePlans from "./ApplePlans";
import { APPLE_IAP } from "@/lib/applePurchases";

// Shown in place of a lesson or study tool the learner's plan doesn't
// open: what it is, that it's part of the paid plans, and a button out to
// the website's pricing page (see lib/premium.ts). The plan itself is
// bought there; AuthContext reloads it when the app comes back.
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
  const language = courseName(course);
  return (
    <ScrollView style={s.scroll} contentContainerStyle={s.wrap}>
      <Text style={s.lock}>🔒</Text>
      {title ? <Text style={s.title}>{title}</Text> : null}
      <Text style={s.body}>
        {APPLE_IAP
          ? kind === "lesson"
            ? `This lesson is part of ${language} Premium.`
            : `This study tool comes with ${language} Premium.`
          : IS_LANGUAGES_APP
          ? kind === "lesson"
            ? `This lesson is part of the ${language} plan.`
            : `This study tool comes with the ${language} plan.`
          : kind === "lesson"
          ? `This lesson is part of Focused Lessons for ${language} (or All Access, for every language).`
          : `This study tool comes with Focused Lessons for ${language} (or All Access, for every language).`}
      </Text>
      {APPLE_IAP ? <ApplePlans course={course} /> : null}
      {canLinkToWebPlans() ? (
      <>
      <Pressable
        style={[s.btn, opening && s.btnDisabled]}
        disabled={opening}
        onPress={async () => {
          setOpening(true);
          await openPremium();
          setOpening(false);
        }}
      >
        <Text style={s.btnText}>{opening ? "Opening…" : APPLE_IAP ? "Or buy on the website" : "See plans"}</Text>
      </Pressable>
      <Text style={s.note}>Opens {APP_WEBSITE.replace("https://", "")} in your browser, already signed in.</Text>
      </>
      ) : null}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: "#FAF7F2" },
  wrap: { flexGrow: 1, alignItems: "center", justifyContent: "center", padding: 24 },
  lock: { fontSize: 32, marginBottom: 12 },
  title: { fontSize: 22, fontWeight: "700", color: "#2A1513", textAlign: "center", marginBottom: 8 },
  body: { fontSize: 15, color: "#333", textAlign: "center", lineHeight: 22, marginBottom: 20, maxWidth: 360 },
  btn: { backgroundColor: "#8B0000", borderRadius: 999, paddingVertical: 14, paddingHorizontal: 28, marginTop: APPLE_IAP ? 16 : 0 },
  btnDisabled: { opacity: 0.6 },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  note: { marginTop: 10, fontSize: 12, color: "#666", textAlign: "center" },
});
