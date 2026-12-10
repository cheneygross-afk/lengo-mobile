// Speech to text for talking to Luz out loud (app review 2026-12-10), on
// the phone's own recognizer (expo-speech-recognition: Apple's speech
// recognizer on iOS, Google's on Android). Needs the native module, so it
// only works in store builds from 1.0.5 on; in an older build (or on the
// web) listeningAvailable() is false and the mic button stays hidden.
import { Platform } from "react-native";
import type { ExpoSpeechRecognitionModuleType } from "expo-speech-recognition/build/ExpoSpeechRecognitionModule.types";

let mod: ExpoSpeechRecognitionModuleType | null | undefined;
function native(): ExpoSpeechRecognitionModuleType | null {
  if (mod !== undefined) return mod;
  if (Platform.OS === "web") return (mod = null);
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    mod = (require("expo-speech-recognition") as { ExpoSpeechRecognitionModule: ExpoSpeechRecognitionModuleType }).ExpoSpeechRecognitionModule;
  } catch {
    mod = null;
  }
  return mod;
}

export function listeningAvailable(): boolean {
  try {
    return !!native()?.isRecognitionAvailable();
  } catch {
    return false;
  }
}

export type Listening = { stop: () => void };

/** Listens until the learner stops talking (or stop() is called), passing
 * what it has heard so far to onText; onDone runs once at the end, with an
 * error message when it couldn't listen. */
export async function startListening(
  lang: string,
  onText: (text: string) => void,
  onDone: (error?: string) => void
): Promise<Listening | null> {
  const m = native();
  if (!m) {
    onDone("Talking out loud needs the latest version of the app.");
    return null;
  }
  const perm = await m.requestPermissionsAsync().catch(() => null);
  if (!perm?.granted) {
    onDone("To talk out loud, allow the microphone and speech recognition in your phone's Settings.");
    return null;
  }
  let finished = false;
  const subs = [
    m.addListener("result", (e) => {
      const text = e.results[0]?.transcript ?? "";
      if (text) onText(text);
    }),
    m.addListener("error", (e) => {
      if (finished) return;
      finished = true;
      subs.forEach((s) => s.remove());
      onDone(e.error === "no-speech" || e.error === "speech-timeout" ? "I didn't hear anything. Tap the mic and try again." : "Couldn't listen just now. Try again, or type instead.");
    }),
    m.addListener("end", () => {
      if (finished) return;
      finished = true;
      subs.forEach((s) => s.remove());
      onDone();
    }),
  ];
  try {
    m.start({ lang, interimResults: true, continuous: false, addsPunctuation: true });
  } catch {
    finished = true;
    subs.forEach((s) => s.remove());
    onDone("Couldn't listen just now. Try again, or type instead.");
    return null;
  }
  return { stop: () => m.stop() };
}
