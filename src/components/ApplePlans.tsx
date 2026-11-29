import { useEffect, useState } from "react";
import { View, Text, Pressable, StyleSheet, ActivityIndicator, Alert, Linking } from "react-native";
import { useAuth } from "@/lib/auth/AuthContext";
import { courseName, type CourseId } from "@/lib/courses";
import { APPLE_IAP, buy, loadPlans, restore, PRIVACY_URL, TERMS_URL, type ApplePlan } from "@/lib/applePurchases";

// Premium through Apple In-App Purchase (iOS): the course's plans with
// Apple's price, a Subscribe button per plan, Restore purchases, and the
// renewal terms Apple asks every subscription screen to show.
export default function ApplePlans({ course, dark = false }: { course: CourseId; dark?: boolean }) {
  const { session, reloadAccess } = useAuth();
  const [plans, setPlans] = useState<ApplePlan[] | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  useEffect(() => {
    if (!APPLE_IAP) return;
    let live = true;
    loadPlans(course)
      .then((p) => live && setPlans(p))
      .catch(() => live && setPlans([]));
    return () => {
      live = false;
    };
  }, [course]);

  if (!APPLE_IAP) return null;
  const userId = session?.user?.id;

  async function subscribe(plan: ApplePlan) {
    if (busy || !userId) return;
    setBusy(plan.productId);
    const result = await buy(plan.productId, userId);
    setBusy(null);
    if (result.ok) {
      await reloadAccess();
      Alert.alert("You're in", `Every ${courseName(course)} lesson and study tool is open.`);
    } else if (!result.cancelled && result.message) {
      Alert.alert("Purchase not finished", result.message);
    }
  }

  async function onRestore() {
    if (busy) return;
    setBusy("restore");
    const r = await restore();
    setBusy(null);
    await reloadAccess();
    Alert.alert(
      r.found > 0 && r.ok ? "Purchases restored" : "Nothing to restore",
      r.found > 0 && r.ok
        ? "Your subscription is active on this account."
        : r.found > 0
          ? "We found your subscription but couldn't confirm it. Please try again in a minute."
          : "This Apple ID has no active Deep End subscription.",
    );
  }

  const text = dark ? s.textDark : null;
  return (
    <View style={s.wrap}>
      {plans === null ? (
        <ActivityIndicator color={dark ? "#fff" : "#8B0000"} />
      ) : plans.length === 0 ? (
        <Text style={[s.fine, text]}>Subscriptions can't be loaded right now. Please try again later.</Text>
      ) : (
        plans.map((p) => (
          <Pressable
            key={p.productId}
            style={[s.btn, dark && s.btnDark, !!busy && s.btnDisabled]}
            disabled={!!busy}
            onPress={() => subscribe(p)}
          >
            {busy === p.productId ? (
              <ActivityIndicator color={dark ? "#8B0000" : "#fff"} />
            ) : (
              <>
                <Text style={[s.btnText, dark && s.btnTextDark]}>
                  Subscribe for {p.price} a {p.period}
                </Text>
                <Text style={[s.btnSub, dark && s.btnSubDark]}>
                  {courseName(course)} Premium, renews every {p.period}
                </Text>
              </>
            )}
          </Pressable>
        ))
      )}
      <Pressable onPress={onRestore} disabled={!!busy} hitSlop={8}>
        <Text style={[s.link, text]}>{busy === "restore" ? "Restoring…" : "Restore purchases"}</Text>
      </Pressable>
      <Text style={[s.fine, text]}>
        Payment is charged to your Apple ID. The subscription renews automatically at the same price unless you cancel at
        least 24 hours before the period ends. Manage or cancel it in your Apple ID settings.
      </Text>
      <View style={s.links}>
        <Pressable onPress={() => Linking.openURL(TERMS_URL)} hitSlop={8}>
          <Text style={[s.link, text]}>Terms of Use</Text>
        </Pressable>
        <Text style={[s.fine, text]}> · </Text>
        <Pressable onPress={() => Linking.openURL(PRIVACY_URL)} hitSlop={8}>
          <Text style={[s.link, text]}>Privacy Policy</Text>
        </Pressable>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  wrap: { width: "100%", maxWidth: 360, alignItems: "center", gap: 10 },
  btn: { width: "100%", backgroundColor: "#8B0000", borderRadius: 16, paddingVertical: 12, paddingHorizontal: 18, alignItems: "center" },
  btnDark: { backgroundColor: "#fff" },
  btnDisabled: { opacity: 0.6 },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  btnTextDark: { color: "#8B0000" },
  btnSub: { color: "#ffffffbb", fontSize: 12, marginTop: 2 },
  btnSubDark: { color: "#8B0000aa" },
  link: { color: "#8B0000", fontSize: 13, fontWeight: "600", textDecorationLine: "underline" },
  fine: { color: "#666", fontSize: 11, lineHeight: 16, textAlign: "center" },
  textDark: { color: "#ffffffcc" },
  links: { flexDirection: "row", alignItems: "center" },
});
