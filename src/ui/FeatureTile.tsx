import type { ReactNode } from "react";
import { Platform, Pressable, StyleSheet, Text, View, type ViewStyle } from "react-native";
import { Icon, type IconName } from "@/ui/Icon";
import { colors, fonts } from "@/ui/theme";

// A colored tile that opens a screen, like the "What's inside" tiles on the
// deependspanish.com homepage (lengo src/components/home/FeatureShowcase.tsx):
// kicker, serif title and one line in white on the left, a small white card
// with a piece of the real feature on the right. Nothing moves until tapped.
// Replaced the plain white NavCard rows on Home (user, 2026-12-09).

// The website's tile colors, in the same order of use.
export const TILE_COLORS = {
  red: "#8B0000",
  sea: "#1F6F78",
  orange: "#CF6A2B",
  ink: "#2A1513",
  brick: "#A2231B",
  rust: "#B94625",
  deepSea: "#16565D",
  amber: "#DF8A32",
} as const;

export default function FeatureTile({ kicker, title, body, bg, preview, icon, onPress }: {
  kicker?: string;
  title: string;
  body: string;
  bg: string;
  /** A small example of the feature; when left out, the icon stands in. */
  preview?: ReactNode;
  icon: IconName;
  onPress: () => void;
}) {
  return (
    <Pressable
      style={({ pressed }) => [styles.tile, { backgroundColor: bg }, pressed && styles.pressed]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${body}`}
    >
      <View style={styles.text}>
        {kicker ? <Text style={styles.kicker}>{kicker}</Text> : null}
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.body}>{body}</Text>
      </View>
      <View style={styles.side} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
        {preview ? (
          <View style={styles.mini}>{preview}</View>
        ) : (
          <View style={styles.iconCard}>
            <Icon name={icon} size={30} color={bg} strokeWidth={2} />
          </View>
        )}
      </View>
    </Pressable>
  );
}

const tileShadow: ViewStyle = Platform.select({
  android: { elevation: 3 },
  default: { shadowColor: "#2A1513", shadowOpacity: 0.16, shadowRadius: 12, shadowOffset: { width: 0, height: 6 } },
}) as ViewStyle;

const miniShadow: ViewStyle = Platform.select({
  android: { elevation: 2 },
  default: { shadowColor: "#000", shadowOpacity: 0.12, shadowRadius: 8, shadowOffset: { width: 0, height: 3 } },
}) as ViewStyle;

export const miniText = StyleSheet.create({
  strong: { fontSize: 13, fontWeight: "700", color: colors.ink },
  base: { fontSize: 13, lineHeight: 18, color: colors.ink },
  small: { fontSize: 11, color: "#2A15138C" },
});

const styles = StyleSheet.create({
  tile: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderRadius: 24,
    padding: 12,
    paddingLeft: 16,
    minHeight: 112,
    ...tileShadow,
  },
  pressed: { transform: [{ scale: 0.985 }], opacity: 0.94 },
  text: { flex: 1, paddingVertical: 4 },
  kicker: { fontSize: 10.5, fontWeight: "700", letterSpacing: 1.4, textTransform: "uppercase", color: "#FFFFFFBF", marginBottom: 2 },
  title: { fontFamily: fonts.display, fontSize: 19, lineHeight: 23, color: "#fff" },
  body: { fontSize: 12.5, lineHeight: 17, color: "#FFFFFFD9", marginTop: 4 },
  side: { width: "50%", alignItems: "stretch" },
  mini: { backgroundColor: "#fff", borderRadius: 14, padding: 11, ...miniShadow },
  iconCard: {
    alignSelf: "flex-end",
    width: 64,
    height: 64,
    borderRadius: 18,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 4,
    ...miniShadow,
  },
});
