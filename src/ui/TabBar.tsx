// The bar along the bottom of the four main screens (Spanish app): Learn
// (Home), Review (Today's review), Talk (Talk with Luz) and Settings,
// so each is one tap from the others instead of only through Home.
//
// Built on the one stack navigator the app already has (no new package,
// so it ships as an app update): Learn goes back to Home; any other tab
// opens over Home, or takes the place of the tab that's showing. It hides
// while the keyboard is up, so a typed message or translation isn't pushed up.
import { useEffect, useState } from "react";
import { Keyboard, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { AppStackParamList } from "@/navigation/types";
import { IS_LANGUAGES_APP } from "@/lib/appVariant";
import { Icon, type IconName } from "@/ui/Icon";
import { colors } from "@/ui/theme";
import { useAuth } from "@/lib/auth/AuthContext";

export type TabKey = "learn" | "review" | "talk" | "me";
type TabRoute = "Home" | "TodayReview" | "Talk" | "Settings";

const TABS: { key: TabKey; label: string; icon: IconName; route: TabRoute }[] = [
  { key: "learn", label: "Learn", icon: "lessons", route: "Home" },
  { key: "review", label: "Review", icon: "review", route: "TodayReview" },
  { key: "talk", label: "Talk", icon: "chat", route: "Talk" },
  { key: "me", label: "Settings", icon: "settings", route: "Settings" },
];

/** Whether the tab bar is shown at all (the Deep End languages app has no Talk or Spanish review). */
export const HAS_TAB_BAR = !IS_LANGUAGES_APP;

export default function TabBar({ active }: { active: TabKey }) {
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const insets = useSafeAreaInsets();
  const [keyboardUp, setKeyboardUp] = useState(false);
  // Deep End for Schools: no Talk with Luz for a school student.
  const { schoolStudent } = useAuth();
  const tabs = schoolStudent ? TABS.filter((t) => t.key !== "talk") : TABS;

  useEffect(() => {
    const showEvt = Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const hideEvt = Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";
    const show = Keyboard.addListener(showEvt, () => setKeyboardUp(true));
    const hide = Keyboard.addListener(hideEvt, () => setKeyboardUp(false));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);

  if (!HAS_TAB_BAR || keyboardUp) return null;

  function go(route: TabRoute, key: TabKey) {
    if (key === active) return;
    if (route === "Home") navigation.popToTop();
    else if (active === "learn") navigation.navigate(route);
    else navigation.replace(route);
  }

  return (
    <View style={[s.bar, { paddingBottom: Math.max(insets.bottom, 8) }]} accessibilityRole="tablist">
      {tabs.map((t) => {
        const on = t.key === active;
        return (
          <Pressable
            key={t.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            accessibilityLabel={t.label}
            onPress={() => go(t.route, t.key)}
            style={({ pressed }) => [s.tab, pressed && s.pressed]}
            hitSlop={4}
          >
            <Icon name={t.icon} size={22} color={on ? colors.foreground : colors.inkMuted} strokeWidth={on ? 2.2 : 1.8} />
            <Text style={[s.label, on && s.labelOn]}>{t.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const s = StyleSheet.create({
  bar: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#2A151326",
    paddingTop: 8,
  },
  tab: { flex: 1, alignItems: "center", justifyContent: "center", gap: 3, minHeight: 44 },
  pressed: { opacity: 0.6 },
  label: { fontSize: 11.5, fontWeight: "600", color: colors.inkMuted },
  labelOn: { color: colors.foreground },
});
