import { Component, type ReactNode } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { errorSnapshot, errorSummary, trackError, trackSavedError } from "@/lib/analytics";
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
        <Pressable accessibilityLabel="Try again"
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

// At most this many promise errors are sent per run of the app, each
// message once, so one failing request in a loop can't flood the log.
const MAX_PROMISE_REPORTS = 8;

/**
 * Errors in promises that nothing caught (an `async` tap handler that
 * threw, a rejected request with no catch). React Native only warns about
 * these while developing; in a store build they vanished without a trace.
 * Hermes, the app's JavaScript engine, can report them: each is logged as
 * "app_error" with where: "promise" (app audit 2026-12-13).
 */
function installPromiseErrorReporting(): void {
  // In development React Native shows these itself; leave its tracker in place.
  if (typeof __DEV__ !== "undefined" && __DEV__) return;
  const hermes = (globalThis as unknown as {
    HermesInternal?: {
      enablePromiseRejectionTracker?: (options: {
        allRejections: boolean;
        onUnhandled: (id: number, rejection: unknown) => void;
        onHandled: (id: number) => void;
      }) => void;
    };
  }).HermesInternal;
  if (!hermes?.enablePromiseRejectionTracker) return;
  const seen = new Set<string>();
  try {
    hermes.enablePromiseRejectionTracker({
      allRejections: true,
      onUnhandled: (_id, rejection) => {
        try {
          const { message } = errorSummary(rejection);
          if (seen.size >= MAX_PROMISE_REPORTS || seen.has(message)) return;
          seen.add(message);
          trackError(rejection, "promise");
        } catch {
          // reporting must never throw
        }
      },
      onHandled: () => {},
    });
  } catch {
    // an engine without the tracker: nothing to install
  }
}

/** Fatal JS errors outside React drawing (a failed tap handler, a promise): logged too. */
export function installGlobalErrorReporting(): void {
  installPromiseErrorReporting();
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
    trackSavedError(pending);
  });
  const previous = eu.getGlobalHandler();
  eu.setGlobalHandler((error, fatal) => {
    trackError(error, "global", !!fatal);
    if (!fatal) return previous(error, fatal);
    // A fatal error closes the app: keep it on the phone so the next
    // launch sends it if this send doesn't make it, and give both a moment.
    void writeJSON(PENDING_KEY, errorSnapshot(error));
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
