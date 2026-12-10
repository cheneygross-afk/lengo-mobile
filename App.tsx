import { StatusBar } from "expo-status-bar";
import { AppState, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Pacifico_400Regular, useFonts } from "@expo-google-fonts/pacifico";
import { Fraunces_600SemiBold, Fraunces_700Bold } from "@expo-google-fonts/fraunces";
import { AuthProvider } from "@/lib/auth/AuthContext";
import RootNavigator from "@/navigation/RootNavigator";
import UpdateGate from "@/components/UpdateGate";
import SpeechStatusToast from "@/components/SpeechStatusToast";
import ErrorBoundary, { installGlobalErrorReporting } from "@/components/ErrorBoundary";
import { trackEvent } from "@/lib/analytics";
import { trackReminderTaps } from "@/lib/studyReminder";

// Crash reports and "app opened" events (app review 2026-12-10).
installGlobalErrorReporting();
trackReminderTaps();
trackEvent("app_open", { cold: true });
let leftAt: number | null = null;
AppState.addEventListener("change", (st) => {
  // Back to the app after 30+ minutes away counts as another open.
  if (st === "background") leftAt = Date.now();
  else if (st === "active" && leftAt !== null && Date.now() - leftAt > 30 * 60 * 1000) trackEvent("app_open", { cold: false });
});

export default function App() {
  // The wordmark font (Pacifico, as in the web app's header) and the
  // Fraunces heading face the website uses. Block on them loading so no
  // screen ever flashes a fallback system font first.
  const [fontsLoaded] = useFonts({
    Pacifico_400Regular,
    Fraunces_600SemiBold,
    Fraunces_700Bold,
    // The motto, "Jump in." (user, 2026-11-14). Bundled as a plain asset
    // (OFL, assets/fonts/LilitaOne-OFL.txt) rather than a new package, so
    // the app's native fingerprint doesn't change and it ships by EAS Update.
    LilitaOne_400Regular: require("./assets/fonts/LilitaOne_400Regular.ttf"),
  });

  if (!fontsLoaded) {
    return <View style={{ flex: 1, backgroundColor: "#FAF7F2" }} />;
  }

  return (
    <SafeAreaProvider>
      <AuthProvider>
        <ErrorBoundary>
          <RootNavigator />
        </ErrorBoundary>
        <SpeechStatusToast />
        <UpdateGate />
        <StatusBar style="auto" />
      </AuthProvider>
    </SafeAreaProvider>
  );
}
