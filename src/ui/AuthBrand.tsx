import { Platform, StyleSheet, Text, View, type ViewStyle } from "react-native";
import { APP_NAME } from "@/lib/appVariant";
import { card, colors, mottoStyle, wordmarkText } from "@/ui/theme";

// The top of the log-in and sign-up screens: the wordmark, the motto and,
// where the screen needs one, a plain instruction (user, 2026-12-19: no
// filler captions that only introduce things).
export default function AuthBrand({ tagline }: { tagline?: string }) {
  return (
    <View style={styles.brand}>
      <Text style={[styles.wordmark, APP_NAME.length > 10 && styles.wordmarkLong]}>{wordmarkText(APP_NAME)}</Text>
      <Text style={styles.motto}>Jump in.</Text>
      {tagline ? <Text style={styles.tagline}>{tagline}</Text> : null}
    </View>
  );
}

const buttonShadow: ViewStyle = Platform.select({
  android: { elevation: 4 },
  default: { shadowColor: "#8B0000", shadowOpacity: 0.28, shadowRadius: 12, shadowOffset: { width: 0, height: 6 } },
}) as ViewStyle;

// Shared by LoginScreen and SignupScreen.
export const authStyles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  container: { flexGrow: 1, justifyContent: "center", paddingHorizontal: 26, paddingVertical: 32 },
  form: { gap: 12 },
  input: {
    ...card,
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 15,
    fontSize: 16,
    color: colors.ink,
  },
  error: { color: "#dc2626", fontSize: 14 },
  button: {
    backgroundColor: colors.foreground,
    borderRadius: 999,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 8,
    ...buttonShadow,
  },
  buttonPressed: { opacity: 0.9, transform: [{ scale: 0.99 }] },
  buttonDisabled: { opacity: 0.6 },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  footer: { textAlign: "center", color: colors.foreground, fontSize: 14, marginTop: 24, fontWeight: "600" },
});

const styles = StyleSheet.create({
  brand: { alignItems: "center", marginBottom: 32 },
  // Pacifico's script letters swing past the edges of the box iOS measures
  // for them, which clipped the tail of the final "d". The side padding and
  // taller line give the glyphs room to draw.
  wordmark: {
    fontFamily: "Pacifico_400Regular",
    fontSize: 48,
    lineHeight: 86,
    paddingHorizontal: 18,
    paddingBottom: 4,
    color: colors.foreground,
  },
  // Longer app names get a smaller size so they fit one line on a phone.
  wordmarkLong: { fontSize: 30, lineHeight: 64, paddingHorizontal: 8 },
  motto: { ...mottoStyle, marginTop: -8 },
  tagline: { fontSize: 15, color: colors.inkSoft, marginTop: 8, textAlign: "center" },
});
