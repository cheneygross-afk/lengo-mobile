import { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { useAuth, planCovers } from "@/lib/auth/AuthContext";
import { APP_COURSES } from "@/lib/appVariant";
import { courseName, type CourseId } from "@/lib/courses";
import { GOOGLE_IAP, STORE_IAP, manageAppleSubscriptions } from "@/lib/applePurchases";
import ApplePlans from "./ApplePlans";

// Settings > Premium on iPhone: buy a course's Premium through Apple
// (Deep End Languages picks the course first), restore, or manage an
// Apple subscription.
export default function PremiumSettings() {
  const { lessonsCourses, schoolStudent } = useAuth();
  const open = APP_COURSES.filter((c) => !planCovers(lessonsCourses, c));
  const [picked, setPicked] = useState<CourseId | null>(null);
  // Nothing is sold to a school student (the school pays).
  if (!STORE_IAP || schoolStudent) return null;
  const course = picked && open.includes(picked) ? picked : open[0];

  return (
    <View style={s.section}>
      <Text style={s.title}>Premium</Text>
      {open.length === 0 ? (
        <Text style={s.sub}>Your plan opens every lesson and study tool.</Text>
      ) : (
        <>
          <Text style={s.sub}>Every lesson and study tool for {APP_COURSES.length > 1 ? "a language" : courseName(course)}. Cancel anytime.</Text>
          {open.length > 1 ? (
            <View style={s.chips}>
              {open.map((c) => (
                <Pressable accessibilityLabel={`${courseName(c)}`} accessibilityRole="button" key={c} onPress={() => setPicked(c)} style={[s.chip, c === course && s.chipOn]}>
                  <Text style={[s.chipText, c === course && s.chipTextOn]}>{courseName(c)}</Text>
                </Pressable>
              ))}
            </View>
          ) : null}
          <View style={s.center}>
            <ApplePlans course={course} />
          </View>
        </>
      )}
      <Pressable accessibilityLabel={`${GOOGLE_IAP ? "Manage Google Play subscription" : "Manage Apple subscription"}`} accessibilityRole="button" onPress={() => void manageAppleSubscriptions()} hitSlop={8} style={s.manage}>
        <Text style={s.link}>{GOOGLE_IAP ? "Manage Google Play subscription" : "Manage Apple subscription"}</Text>
      </Pressable>
    </View>
  );
}

const s = StyleSheet.create({
  section: { padding: 18, borderRadius: 14, backgroundColor: "#fff", borderWidth: 1, borderColor: "#2A151312" },
  title: { fontSize: 15, fontWeight: "700", color: "#2A1513", marginBottom: 4 },
  sub: { fontSize: 13, color: "#555", marginBottom: 12 },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 12 },
  chip: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 999, borderWidth: 1, borderColor: "#ddd" },
  chipOn: { backgroundColor: "#8B0000", borderColor: "#8B0000" },
  chipText: { color: "#333", fontSize: 13 },
  chipTextOn: { color: "#fff", fontWeight: "600" },
  center: { alignItems: "center" },
  manage: { marginTop: 14, alignSelf: "center" },
  link: { color: "#8B0000", fontSize: 13, fontWeight: "600", textDecorationLine: "underline" },
});
