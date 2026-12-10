import { Component, type ReactNode } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { trackError, trackEvent } from "@/lib/analytics";
import { readJSON, writeJSON } from "@/lib/storage/asyncStore";
import { colors, fonts } from "@/ui/theme";

// The safety net (app review 2026-12-10). Before this, an error while
// drawing any screen left the learner looking at a blank screen, and we
// never heard about it. Now the error is sent to the website's event log
// ("app_error", read on /admin/analytics) and the learner gets a plain
// message with a button that redraws the app.
type State = { failed: boolean };

export default class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    trackError(error, "screen");
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <View style={s.wrap}>
        <Text style={s.title}>Something went wrong</Text>
        <Text style={s.body}>Sorry about that. We've been told about it. Your progress is safe.</Text>
        <Pressable
          style={({ pressed }) => [s.btn, pressed && { opacity: 0.9 }]}
          onPress={() => this.setState({ failed: false })}
          accessibilityRole="button"
        >
          <Text style={s.btnText}>Try again</Text>
        </Pressable>
      </View>
    );
  }
}

/** Fatal JS errors outside React drawing (a failed tap handler, a promise): logged too. */
export function installGlobalErrorReporting(): void {
  // ErrorUtils is React Native's global error hook (absent on the web build).
  const g = globalThis as unknown as {
    ErrorUtils?: { getGlobalHandler: () => (e: unknown, fatal?: boolean) => void; setGlobalHandler: (h: (e: unknown, fatal?: boolean) => void) => void };
  };
  const eu = g.ErrorUtils;
  if (!eu) return;
  // A crash from the last run that couldn't be sent before the app closed.
  void readJSON<Record<string, unknown> | null>(PENDING_KEY, null).then((pending) => {
    if (!pending) return;
    void writeJSON(PENDING_KEY, null);
    trackEvent("app_error", { ...pending, where: "global", fatal: true, lastRun: true });
  });
  const previous = eu.getGlobalHandler();
  eu.setGlobalHandler((error, fatal) => {
    trackError(error, "global", !!fatal);
    if (!fatal) return previous(error, fatal);
    // A fatal error closes the app: keep it on the phone so the next
    // launch sends it if this send doesn't make it, and give both a moment.
    const e = error instanceof Error ? error : new Error(String(error));
    void writeJSON(PENDING_KEY, { message: e.message.slice(0, 300), stack: (e.stack ?? "").split("\n").slice(0, 8).join("\n").slice(0, 1000) });
    setTimeout(() => previous(error, fatal), 400);
  });
}

const PENDING_KEY = "deepend-pending-crash";

const s = StyleSheet.create({
  wrap: { flex: 1, alignItems: "center", justifyContent: "center", padding: 28, backgroundColor: colors.background },
  title: { fontFamily: fonts.display, fontSize: 24, color: colors.ink, textAlign: "center", marginBottom: 10 },
  body: { fontSize: 15, color: colors.inkSoft, textAlign: "center", lineHeight: 22, marginBottom: 24, maxWidth: 320 },
  btn: { backgroundColor: colors.foreground, borderRadius: 999, paddingVertical: 14, paddingHorizontal: 32 },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
