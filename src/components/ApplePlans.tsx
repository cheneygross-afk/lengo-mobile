import { useEffect, useState } from "react";
import { View, Text, Pressable, StyleSheet, ActivityIndicator, Alert, Linking } from "react-native";
import { useAuth } from "@/lib/auth/AuthContext";
import { courseName, type CourseId } from "@/lib/courses";
import { GOOGLE_IAP, STORE_IAP, buy, loadPlans, restore, PRIVACY_URL, TERMS_URL, type ApplePlan } from "@/lib/applePurchases";
import { trackEvent } from "@/lib/analytics";

// Premium through Apple In-App Purchase (iOS) or Google Play (Android):
// the course's plans with the store's price, a Subscribe button per plan, Restore purchases, and the
// renewal terms Apple asks every subscription screen to show.
export default function ApplePlans({ course, dark = false }: { course: CourseId; dark?: boolean }) {
  const { session, reloadAccess } = useAuth();
  const [plans, setPlans] = useState<ApplePlan[] | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  useEffect(() => {
    if (!STORE_IAP) return;
    let live = true;
    loadPlans(course)
      // Yearly first: it's the better deal (app review 2026-12-10).
      .then((p) => live && setPlans([...p].sort((a, b) => (a.period === b.period ? 0 : a.period === "year" ? -1 : 1))))
      .catch(() => live && setPlans([]));
    return () => {
      live = false;
    };
  }, [course]);

  if (!STORE_IAP) return null;
  const userId = session?.user?.id;

  async function subscribe(plan: ApplePlan) {
    if (busy || !userId) return;
    setBusy(plan.key);
    trackEvent("purchase_started", { course, product: plan.productId });
    const result = await buy(plan, userId);
    setBusy(null);
    trackEvent(result.ok ? "purchase_done" : result.cancelled ? "purchase_cancelled" : "purchase_failed", {
      course,
      product: plan.productId,
      message: result.ok || result.cancelled ? null : (result.message ?? "").slice(0, 200),
    });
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
          : GOOGLE_IAP
            ? "This Google account has no active Deep End subscription."
            : "This Apple ID has no active Deep End subscription.",
    );
  }

  const text = dark ? s.textDark : null;
  // "Save N%" on the yearly plan, against twelve months of the monthly one.
  const monthly = plans?.find((p) => p.period === "month")?.amount ?? null;
  const yearly = plans?.find((p) => p.period === "year")?.amount ?? null;
  const savePct = monthly && yearly ? Math.round((1 - yearly / (monthly * 12)) * 100) : 0;
  return (
    <View style={s.wrap}>
      {plans === null ? (
        <ActivityIndicator color={dark ? "#fff" : "#8B0000"} />
      ) : plans.length === 0 ? (
        <Text style={[s.fine, text]}>Subscriptions can't be loaded right now. Please try again later.</Text>
      ) : (
        plans.map((p) => (
          <Pressable accessibilityRole="button"
            key={p.key}
            style={[s.btn, p.period === "month" && plans.length > 1 && s.btnSecond, dark && s.btnDark, !!busy && s.btnDisabled]}
            disabled={!!busy}
            accessibilityLabel={`${p.period === "year" && savePct >= 5 ? `Best value, save ${savePct} percent. ` : ""}Subscribe for ${p.price} a ${p.period}. ${courseName(course)} Premium, renews every ${p.period}.`}
            accessibilityState={{ disabled: !!busy, busy: busy === p.key }}
            onPress={() => subscribe(p)}
          >
            {busy === p.key ? (
              <ActivityIndicator color={dark ? "#8B0000" : "#fff"} />
            ) : (
              <>
                {p.period === "year" && savePct >= 5 ? (
                  <Text style={[s.badge, dark && s.badgeDark]}>Best value · save {savePct}%</Text>
                ) : null}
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
      <Pressable accessibilityRole="button" accessibilityLabel="Restore purchases" accessibilityState={{ disabled: !!busy, busy: busy === "restore" }} onPress={onRestore} disabled={!!busy} hitSlop={8}>
        <Text style={[s.link, text]}>{busy === "restore" ? "Restoring…" : "Restore purchases"}</Text>
      </Pressable>
      <Text style={[s.fine, text]}>
        {GOOGLE_IAP
          ? "Payment is charged to your Google Play account. The subscription renews automatically at the same price unless you cancel it before the period ends. Manage or cancel it in Google Play under Payments & subscriptions."
          : "Payment is charged to your Apple ID. The subscription renews automatically at the same price unless you cancel at least 24 hours before the period ends. Manage or cancel it in your Apple ID settings."}
      </Text>
      <View style={s.links}>
        <Pressable accessibilityRole="link" accessibilityLabel="Terms of Use" onPress={() => Linking.openURL(TERMS_URL)} hitSlop={8}>
          <Text style={[s.link, text]}>Terms of Use</Text>
        </Pressable>
        <Text style={[s.fine, text]}> · </Text>
        <Pressable accessibilityRole="link" accessibilityLabel="Privacy Policy" onPress={() => Linking.openURL(PRIVACY_URL)} hitSlop={8}>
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
  // The monthly plan, when a yearly one sits above it: same size, lighter.
  btnSecond: { backgroundColor: "#A33A2E" },
  badge: { color: "#2A1513", backgroundColor: "#E9A23B", fontSize: 11, fontWeight: "700", paddingHorizontal: 8, paddingVertical: 2, borderRadius: 999, overflow: "hidden", marginBottom: 4 },
  badgeDark: { color: "#fff", backgroundColor: "#8B0000" },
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
