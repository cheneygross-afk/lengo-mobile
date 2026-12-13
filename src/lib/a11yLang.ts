// The language a screen reader should read a piece of text in.
//
// Without it, VoiceOver reads Spanish with the phone's own (English)
// voice, which is unintelligible. React Native's accessibilityLanguage
// (iPhone and iPad; Android's TalkBack works the language out for itself)
// takes a BCP 47 tag. Spanish follows the learner's "Spanish I want to
// learn" choice: es-ES for Spain, es-MX for Latin America (iOS has no
// es-US VoiceOver voice on every device; es-MX is always there).
import type { SpeechLang } from "./speech";
import { getSpanishVariety, spanishAccessibilityLang } from "./spanishVariety";

export function accessibilityLang(lang: SpeechLang | null | undefined): string | undefined {
  if (!lang) return undefined;
  if (lang === "es-ES" || lang === "es-US") return spanishAccessibilityLang(getSpanishVariety());
  return lang;
}
