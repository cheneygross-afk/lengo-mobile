import { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ScrollView,
  Keyboard,
  Platform,
  ActivityIndicator,
  useWindowDimensions,
} from "react-native";
import { toHiragana } from "wanakana";
import {
  detectDirection,
  swapDirection,
  directionPillLabel,
  directionHeading,
  sourceLabel,
  fetchTranslation,
  type Direction,
  type TranslationResult,
} from "@/lib/translate/api";
import { buildCustomFlashcardEntry, loadFlashcards, saveFlashcards } from "@/lib/flashcards/store";
import TapText from "@/components/TapText";
import { ENGLISH_LANG, FRENCH_LANG, GERMAN_LANG, ITALIAN_LANG, JAPANESE_LANG, PORTUGUESE_LANG, SPANISH_LANG, type SpeechLang } from "@/lib/speech";

// The voice for one side of a direction ("en-de" -> English, then German):
// the course language's words in a result are tap-to-hear, English isn't.
const SIDE_LANG: Record<string, SpeechLang> = {
  en: ENGLISH_LANG,
  es: SPANISH_LANG,
  ja: JAPANESE_LANG,
  fr: FRENCH_LANG,
  de: GERMAN_LANG,
  pt: PORTUGUESE_LANG,
  it: ITALIAN_LANG,
};

function ResultText({ text, side, style }: { text: string; side: string; style: object }) {
  const lang = SIDE_LANG[side] ?? ENGLISH_LANG;
  if (lang === ENGLISH_LANG) return <Text style={style}>{text}</Text>;
  return <TapText text={text} lang={lang} mode="target" style={style} />;
}

// Mobile port of the web app's TranslateSearch, moved from the top nav
// bar (where the website keeps it, next to Log in/Settings) to a bar
// pinned at the bottom of the screen -- mobile has no persistent top
// chrome, and a bottom bar sits within thumb reach and stays out of the
// way of whatever screen is showing above it. Rendered once, outside the
// navigation stack, so it's available everywhere in the app the same way
// it is on every page of the website.
//
// `language` is whichever track is selected on Home -- it picks the
// active pair (Spanish<->English or Japanese<->English), same as the
// website's TranslateSearch picks en-ja/ja-en on /lessons/ja pages
// instead of en-es/es-en everywhere else. The swap button still reverses
// direction *within* that pair; it never crosses to the other language.

// RN can't switch the OS keyboard into a Japanese IME, so JA->EN input
// works the way most web IMEs do: the student types romaji on the
// ordinary keyboard and it's converted to hiragana live, using wanakana.
// The conversion is driven off a raw-keystroke buffer kept separately
// from what's shown in the box (`jaRawBufferRef`), not by re-parsing the
// already-converted kana on screen -- recomputing from the real romaji
// is what keeps multi-character combinations (digraphs like "sha",
// doubled consonants like "kk", backspacing mid-syllable) converting
// correctly. wanakana's own IMEMode option was tried first and rejected:
// it mis-converts some sequences (e.g. "konni" drops the ん), where a
// plain toHiragana() over the tracked raw buffer does not.
function convertJapaneseInput(
  rawBufferRef: React.MutableRefObject<string>,
  newText: string,
  prevDisplayed: string
): string {
  let raw = rawBufferRef.current;
  if (newText.length > prevDisplayed.length && newText.startsWith(prevDisplayed)) {
    // Appended at the end -- the normal case while typing.
    raw += newText.slice(prevDisplayed.length);
  } else if (newText.length < prevDisplayed.length && prevDisplayed.startsWith(newText)) {
    // Backspaced from the end -- drop raw characters one at a time until
    // the displayed conversion actually shrinks by what was deleted,
    // since one visible kana character can be 1-3 raw letters.
    while (raw.length > 0 && toHiragana(raw).length > newText.length) {
      raw = raw.slice(0, -1);
    }
  } else {
    // Paste, autocomplete, or an edit in the middle of the text -- no
    // reliable way to diff this against a raw buffer, so treat the new
    // text as the raw buffer going forward.
    raw = newText;
  }
  rawBufferRef.current = raw;
  return toHiragana(raw);
}

// "it" is the Italian course.
export default function TranslateBar({ language }: { language: "es" | "ja" | "fr" | "de" | "pt" | "it" }) {
  const [query, setQuery] = useState("");
  const [manualOverride, setManualOverride] = useState<Direction | null>(null);
  const direction = manualOverride ?? detectDirection(query, language);
  const [open, setOpen] = useState(false);
  const [focused, setFocused] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TranslationResult | null>(null);
  const [savedIndexes, setSavedIndexes] = useState<Set<number>>(new Set());

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const requestIdRef = useRef(0);
  const inputRef = useRef<TextInput>(null);
  const jaRawBufferRef = useRef("");
  const { height: windowHeight } = useWindowDimensions();

  // Lift the bar above the keyboard. KeyboardAvoidingView did nothing on
  // Android (and could leave this absolutely placed bar under the keyboard
  // on iOS), so the bar's bottom is raised to the keyboard's top edge:
  // the window's height less where the keyboard starts. When Android
  // resizes the window for the keyboard instead, the two match and the
  // lift is 0, so the bar is never lifted twice.
  const [keyboardTop, setKeyboardTop] = useState<number | null>(null);
  useEffect(() => {
    const showEvent = Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const hideEvent = Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";
    const show = Keyboard.addListener(showEvent, (e) => setKeyboardTop(e.endCoordinates.screenY));
    const hide = Keyboard.addListener(hideEvent, () => setKeyboardTop(null));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);
  const keyboardLift = keyboardTop === null ? 0 : Math.max(0, windowHeight - keyboardTop);

  useEffect(() => {
    setManualOverride(null);
    setQuery("");
    setResult(null);
    setError(null);
    setOpen(false);
    jaRawBufferRef.current = "";
  }, [language]);

  // Same visibility condition the panel itself renders on below.
  const panelVisible = open && !!query.trim();

  useEffect(() => {
    const trimmed = query.trim();
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (!trimmed) {
      setResult(null);
      setError(null);
      setLoading(false);
      return;
    }

    const requestId = ++requestIdRef.current;
    debounceRef.current = setTimeout(() => {
      setLoading(true);
      fetchTranslation(trimmed, direction).then((outcome) => {
        if (requestId !== requestIdRef.current) return;
        setLoading(false);
        if (outcome.ok) {
          setResult(outcome.result);
          setSavedIndexes(new Set());
          setError(null);
        } else {
          setResult(null);
          setError(outcome.error);
        }
      });
    }, 450);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, direction]);

  async function saveSenseToFlashcards(sense: TranslationResult["senses"][number], index: number) {
    if (!result) return;
    const isJapanese = result.direction === "en-ja" || result.direction === "ja-en";
    const isFrench = result.direction === "en-fr" || result.direction === "fr-en";
    const isGerman = result.direction === "en-de" || result.direction === "de-en";
    const isPortuguese = result.direction === "en-pt" || result.direction === "pt-en";
    const isItalian = result.direction === "en-it" || result.direction === "it-en";
    // The flashcards store's "es" field always holds the foreign-language
    // term (Spanish or Japanese) and "en" holds the English side,
    // regardless of which direction this lookup ran in -- same
    // convention the website's TranslateSearch uses.
    const foreignIsTranslation =
      result.direction === "en-es" || result.direction === "en-ja" || result.direction === "en-fr" || result.direction === "en-de" || result.direction === "en-pt" || result.direction === "en-it";
    const [es, en] = foreignIsTranslation ? [sense.translation, result.input] : [result.input, sense.translation];
    const note = sense.example ? `e.g. "${sense.example.source}"` : sense.note;
    const entry = buildCustomFlashcardEntry({
      es,
      en,
      note,
      // guessPartOfSpeech()'s heuristics only make sense for Spanish, and
      // a Japanese-sourced card belongs in the Japanese Flashcards deck,
      // same as one typed there directly (see levelPath / FlashcardsScreen).
      // A French one goes in the French deck ("fr", as the website files
      // hand-written French cards).
      // A German one goes in the German deck ("de"), the same way, and a
      // Portuguese one in the Portuguese deck ("pt"), never the Spanish one,
      // and an Italian one in the Italian deck ("it").
      levelPath: isJapanese ? "ja" : isFrench ? "fr" : isGerman ? "de" : isPortuguese ? "pt" : isItalian ? "it" : undefined,
      guessPos: !isJapanese && !isFrench && !isGerman && !isPortuguese && !isItalian,
    });
    const map = await loadFlashcards();
    map[entry.id] = entry;
    await saveFlashcards(map);
    setSavedIndexes((prev) => new Set(prev).add(index));
  }

  // Closes the results panel AND dismisses the keyboard -- used both by
  // the panel's own close button and by tapping anywhere outside the bar
  // (the backdrop below), so either one behaves the same way.
  function close() {
    setOpen(false);
    setFocused(false);
    inputRef.current?.blur();
    Keyboard.dismiss();
  }

  // Reverses direction AND swaps what's on screen -- the current
  // translation becomes the new input, same as the web app's swap
  // button. With no result yet (still loading, or nothing looked up),
  // there's nothing to swap in, so only the direction flips.
  function swap() {
    const next = swapDirection(direction);
    setManualOverride(next);
    const topTranslation = result?.senses[0]?.translation;
    const nextQuery = topTranslation ?? query;
    if (topTranslation) setQuery(topTranslation);
    // Keep the romaji-conversion buffer in step with whatever ends up in
    // the box: swapping into JA->EN with a (already-kana) translation
    // now showing means further typing should build on that kana, and
    // swapping away from JA->EN makes the buffer irrelevant either way.
    jaRawBufferRef.current = next === "ja-en" ? nextQuery : "";
  }

  return (
    <View style={[s.wrap, { bottom: keyboardLift }]}>
      {focused && <Pressable accessibilityLabel="Close the translator" accessibilityRole="button" style={[s.backdrop, { height: windowHeight }]} onPress={close} />}

      {panelVisible && (
        <View style={s.panel}>
          <View style={s.panelHeader}>
            <Text style={s.panelHeading}>{directionHeading(direction)}</Text>
            <Pressable accessibilityRole="button" accessibilityLabel="Close" style={s.panelCloseBtn} onPress={close} hitSlop={8}>
              <Text style={s.panelClose}>✕</Text>
            </Pressable>
          </View>
          <ScrollView style={s.panelScroll} keyboardShouldPersistTaps="handled">
            {loading ? (
              <ActivityIndicator style={{ marginVertical: 12 }} color="#8B0000" />
            ) : error ? (
              <Text style={s.panelMuted}>{error}</Text>
            ) : result && result.senses.length ? (
              <>
                {result.senses.map((sense, i) => {
                  const saved = savedIndexes.has(i);
                  return (
                    <View key={i} style={[s.sense, i > 0 && s.senseDivider]}>
                      <View style={s.senseTop}>
                        <View style={s.senseTextWrap}>
                          <Text style={s.senseTranslation}>
                            {/* Gender is only given for Spanish nouns ("el"/"la"). */}
                            {sense.gender && result.direction === "en-es" ? (sense.gender === "m" ? "el " : "la ") : ""}
                            <ResultText text={sense.translation} side={result.direction.slice(3)} style={s.senseTranslation} />
                          </Text>
                          {(sense.partOfSpeech || sense.note) && (
                            <Text style={s.senseMeta}>
                              {[sense.partOfSpeech, sense.note].filter(Boolean).join(" · ")}
                            </Text>
                          )}
                        </View>
                        <Pressable accessibilityLabel={`${saved ? "Saved ✓" : "+ Flashcard"}`} accessibilityRole="button"
                          style={[s.saveBtn, saved && s.saveBtnSaved]}
                          disabled={saved}
                          onPress={() => saveSenseToFlashcards(sense, i)}
                        >
                          <Text style={[s.saveBtnText, saved && s.saveBtnTextSaved]}>
                            {saved ? "Saved ✓" : "+ Flashcard"}
                          </Text>
                        </Pressable>
                      </View>
                      {sense.example && (
                        <Text style={s.senseExample}>
                          "<ResultText text={sense.example.source} side={result.direction.slice(0, 2)} style={s.senseExample} />"{" "}
                          <Text style={s.senseExampleArrow}>→</Text>{" "}
                          <ResultText text={sense.example.target} side={result.direction.slice(3)} style={s.senseExample} />
                        </Text>
                      )}
                    </View>
                  );
                })}
                <Text style={s.sourceLabel}>{sourceLabel(result.senses)}</Text>
              </>
            ) : null}
          </ScrollView>
        </View>
      )}

      <View style={s.bar}>
        <View style={s.pill}>
          <Text style={s.pillText}>{directionPillLabel(direction)}</Text>
        </View>
        <TextInput
          ref={inputRef}
          value={query}
          onChangeText={(value) => {
            const isJapaneseInput = direction === "ja-en";
            const next = isJapaneseInput ? convertJapaneseInput(jaRawBufferRef, value, query) : value;
            setQuery(next);
            setOpen(true);
            if (!next.trim()) {
              setManualOverride(null);
              jaRawBufferRef.current = "";
            }
          }}
          onFocus={() => {
            setFocused(true);
            if (query.trim()) setOpen(true);
          }}
          onBlur={() => setFocused(false)}
          placeholder="Translate…"
          placeholderTextColor="#2A151340"
          style={s.input}
        />
        {query.trim().length > 0 && (
          <Pressable accessibilityLabel="Swap languages" accessibilityRole="button" style={s.swapBtn} onPress={swap} hitSlop={8}>
            <Text style={s.swapBtnText}>⇄</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  // Pinned to the bottom of the screen and stacked above everything else
  // (see HomeScreen.tsx, which no longer reacts to this opening at all).
  // Height is intrinsic to content, so it grows *upward* from this fixed
  // bottom edge as the results panel/keyboard appear, covering whatever
  // is behind it instead of shifting or squeezing the rest of the
  // screen's layout.
  wrap: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#FAF7F2",
  },
  // Full-height, tap-anywhere-else scrim: only shown while the input has
  // focus, sits behind the bar/panel (they're declared after it, so they
  // paint on top), and closing on press is what makes "tap outside the
  // keyboard/bar to dismiss" work regardless of what's showing above this
  // bar in the rest of the screen.
  backdrop: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
  },
  bar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginHorizontal: 14,
    marginBottom: 12,
    marginTop: 2,
    paddingVertical: 6,
    paddingRight: 6,
    paddingLeft: 6,
    backgroundColor: "#fff",
    borderRadius: 22,
    shadowColor: "#1C140C",
    shadowOpacity: 0.1,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  pill: {
    backgroundColor: "#8B0000",
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  pillText: { fontSize: 11, fontWeight: "700", letterSpacing: 0.3, color: "#fff" },
  input: { flex: 1, fontSize: 15, color: "#1A1512", padding: 0 },
  swapBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#F1EBE3",
    alignItems: "center",
    justifyContent: "center",
  },
  swapBtnText: { fontSize: 15, color: "#8B0000" },

  panel: {
    marginHorizontal: 14,
    marginBottom: 10,
    maxHeight: 320,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 16,
    shadowColor: "#1C140C",
    shadowOpacity: 0.12,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  panelHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  panelHeading: { fontSize: 11, fontWeight: "700", letterSpacing: 0.6, textTransform: "uppercase", color: "#8B0000", opacity: 0.8 },
  panelCloseBtn: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#F1EBE3",
    alignItems: "center",
    justifyContent: "center",
  },
  panelClose: { fontSize: 11, color: "#2A151366" },
  panelScroll: { maxHeight: 260 },
  panelMuted: { color: "#2A151366", fontSize: 14, paddingVertical: 4 },

  sense: { paddingVertical: 10 },
  senseDivider: { borderTopWidth: 1, borderTopColor: "#F1EBE3" },
  senseTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", gap: 10 },
  senseTextWrap: { flex: 1 },
  senseTranslation: { fontSize: 18, fontWeight: "700", color: "#1A1512" },
  senseMeta: { fontSize: 12, color: "#2A151366", marginTop: 3 },
  senseExample: { fontSize: 12.5, color: "#2A151390", marginTop: 8, fontStyle: "italic" },
  senseExampleArrow: { color: "#2A151355", fontStyle: "normal" },
  saveBtn: {
    backgroundColor: "rgba(122,31,31,0.08)",
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  saveBtnSaved: { backgroundColor: "#F1EBE3" },
  saveBtnText: { fontSize: 11, color: "#8B0000", fontWeight: "700" },
  saveBtnTextSaved: { color: "#2A151344" },
  sourceLabel: { fontSize: 10.5, color: "#2A151345", marginTop: 12, paddingTop: 12, borderTopWidth: 1, borderTopColor: "#F1EBE3" },
});
