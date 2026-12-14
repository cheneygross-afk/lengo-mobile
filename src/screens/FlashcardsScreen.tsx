import { useCallback, useEffect, useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { AppStackParamList } from "@/navigation/types";
import { loadFlashcards, saveFlashcards, type FlashcardEntry } from "@/lib/flashcards/store";
import { seedJapaneseAlphabetDecks } from "@/lib/lessons/ja-alphabet-decks";
import { gradeCard, type ReviewGrade } from "@/lib/srs";
import { getDueCardsForToday, noteCardReviewed } from "@/lib/learnerPrefs";
import { creditStudy } from "@/lib/studyDays";
import { FLASHCARD_MINUTES, STREAK_MIN_FLASHCARDS } from "@/lib/studyCredit";
import { ENGLISH_LANG, SPANISH_LANG, langForLevelPath, speak, stopSpeaking } from "@/lib/speech";
import { deckExample } from "@/lib/decks";
import TapText, { spokenPieces } from "@/components/TapText";
import AudioGate from "@/components/AudioGate";
import { useAudioPreload, useWarmSpeech } from "@/lib/useAudioPreload";
import type { SpeechItem } from "@/lib/speech";
import { courseOfLevelPath } from "@/lib/courses";
import { accessibilityLang } from "@/lib/a11yLang";

type Props = NativeStackScreenProps<AppStackParamList, "Flashcards">;

// lang defaults to "es" (Spanish) so the Home screen's existing
// navigation call, and every card already in a learner's deck (their
// levelPath is "a1", never "ja*"), keep working unchanged. Japanese
// cards are a separate deck, same as the website's own /lessons/ja/
// flashcards page filters to card.levelPath.startsWith("ja").
export default function FlashcardsScreen({ route, navigation }: Props) {
  const lang = route.params?.lang ?? "es";
  const [all, setAll] = useState<Record<string, FlashcardEntry>>({});
  const [due, setDue] = useState<FlashcardEntry[]>([]);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [example, setExample] = useState<{ es: string; en: string } | null>(null);

  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      setLoading(true);
      (async () => {
        if (lang === "ja") await seedJapaneseAlphabetDecks();
        const map = await loadFlashcards();
        if (cancelled) return;
        const scoped = Object.fromEntries(
          Object.entries(map).filter(([, card]) => courseOfLevelPath(card.levelPath) === lang)
        );
        // Never-reviewed cards are capped at the new-cards-per-day setting.
        const dueToday = await getDueCardsForToday(Object.values(scoped));
        if (cancelled) return;
        setAll(scoped);
        setDue(dueToday);
        setIndex(0);
        setRevealed(false);
        setLoading(false);
      })();
      return () => {
        cancelled = true;
      };
    }, [lang])
  );

  async function grade(g: ReviewGrade) {
    const card = due[index];
    if (!card) return;
    // About 10 seconds a card toward today's goal; the day counts toward
    // the streak from the STREAK_MIN_FLASHCARDS-th card, or when the due
    // pile is cleared, whichever comes first.
    const graded = index + 1;
    void noteCardReviewed(card).then(() =>
      creditStudy(FLASHCARD_MINUTES, { counts: graded >= STREAK_MIN_FLASHCARDS || graded >= due.length })
    );
    const updated = gradeCard(card, g);
    const nextAll = { ...all, [updated.id]: updated };
    setAll(nextAll);
    // Merge into the real store instead of writing `nextAll` directly --
    // `all` here only holds this screen's language-scoped slice, and a
    // plain overwrite would drop every card from the other language.
    const fullStore = await loadFlashcards();
    fullStore[updated.id] = updated;
    await saveFlashcards(fullStore);
    setRevealed(false);
    setIndex((i) => i + 1);
  }

  const card = due[index];

  // Every due card's word (played as the card shows, and tap by tap) is
  // made ready before the first card, so none of them waits on a download.
  const cardSpeech = (c: FlashcardEntry | undefined): SpeechItem[] => {
    if (!c) return [];
    const l = langForLevelPath(c.levelPath);
    return [{ text: c.es, lang: l }, ...spokenPieces(c.es, l, "target")];
  };
  const audio = useAudioPreload(loading || due.length === 0 ? null : `cards/${lang}/${due.map((c) => c.id).join("|")}`, () =>
    due.flatMap(cardSpeech)
  );
  useWarmSpeech(audio.ready, () => [...cardSpeech(due[index]), ...cardSpeech(due[index + 1])], [due, index]);

  // Every card gets pronounced as soon as it's shown -- both the front
  // (target-language) side, and, when the learner reveals it, the same
  // word again isn't re-spoken (revealing shows the English side, which
  // is silent by design; the speaker button below lets them replay the
  // target-language word on demand).
  //
  // This effect (and every other hook) must run before any early return
  // below -- React requires the same hooks, in the same order, on every
  // render. Hoisting `card` and this effect above the `loading`/`!card`
  // checks (rather than conditionally skipping the hook itself) is what
  // keeps that invariant, and is guarded internally instead.
  useEffect(() => {
    if (loading || !card || !audio.ready) return;
    speak(card.es, langForLevelPath(card.levelPath));
    return () => stopSpeaking();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading, card?.id, audio.ready]);

  // Cards added from a frequency deck show the deck's example sentence
  // once revealed (it lives in the deck data, not on the card).
  useEffect(() => {
    setExample(null);
    if (!card) return;
    let cancelled = false;
    void deckExample(card).then((ex) => {
      if (!cancelled) setExample(ex);
    });
    return () => {
      cancelled = true;
    };
  }, [card?.id]);

  const decksLink =
    lang === "es" ? (
      <Pressable accessibilityLabel="Add a frequency deck ›" accessibilityRole="button" style={s.decksLink} onPress={() => navigation.navigate("FrequencyDecks")}>
        <Text style={s.decksLinkText}>Add a frequency deck ›</Text>
      </Pressable>
    ) : null;

  if (loading) {
    return (
      <View style={s.center}>
        <Text>Loading…</Text>
      </View>
    );
  }

  if (card && !audio.ready) {
    return (
      <View style={{ flex: 1 }}>
        <AudioGate {...audio} />
      </View>
    );
  }

  if (!card) {
    return (
      <View style={s.center}>
        <Text style={s.emptyTitle}>Nothing due right now</Text>
        <Text style={s.emptyBody}>
          {Object.keys(all).length === 0
            ? "Finish a lesson to start building your review deck."
            : "Come back later, or finish another lesson to add more cards."}
        </Text>
        {decksLink}
      </View>
    );
  }

  return (
    <View style={s.container}>
      <Text style={s.progress}>
        {index + 1} of {due.length} due
      </Text>
      <Pressable accessibilityLabel={revealed ? `${card.es}, ${card.en}` : card.es} accessibilityRole="button" accessibilityHint={revealed ? "Hides the answer" : "Shows the answer"} style={s.card} onPress={() => setRevealed((r) => !r)}>
        <View style={s.esRow}>
          <Text style={s.es} accessibilityLanguage={accessibilityLang(langForLevelPath(card.levelPath))}>{card.es}</Text>
          <Pressable accessibilityRole="button" accessibilityLabel="Hear it"
            style={s.speakerBtn}
            hitSlop={10}
            onPress={(e) => {
              e.stopPropagation();
              speak(card.es, langForLevelPath(card.levelPath));
            }}
          >
            <Text style={s.speakerIcon}>🔊</Text>
          </Pressable>
        </View>
        {revealed ? (
          <>
            <View style={s.divider} />
            <Text style={s.en}>{card.en}</Text>
            {card.pos ? <Text style={s.pos}>{card.pos}</Text> : null}
            {example ? (
              <View style={s.example}>
                <TapText text={example.es} lang={SPANISH_LANG} mode="target" style={s.exampleEs} />
                <TapText text={example.en} lang={ENGLISH_LANG} mode="english" style={s.exampleEn} />
              </View>
            ) : null}
          </>
        ) : (
          <Text style={s.tapHint}>Tap to reveal</Text>
        )}
      </Pressable>

      {revealed && (
        <View style={s.gradeRow}>
          <GradeButton label="Again" color="#dc2626" onPress={() => grade("again")} />
          <GradeButton label="Hard" color="#d97706" onPress={() => grade("hard")} />
          <GradeButton label="Good" color="#16a34a" onPress={() => grade("good")} />
          <GradeButton label="Easy" color="#2563eb" onPress={() => grade("easy")} />
        </View>
      )}
      {decksLink}
    </View>
  );
}

function GradeButton({ label, color, onPress }: { label: string; color: string; onPress: () => void }) {
  return (
    <Pressable accessibilityLabel={`${label}`} accessibilityRole="button" style={[s.gradeButton, { borderColor: color }]} onPress={onPress}>
      <Text style={[s.gradeButtonText, { color }]}>{label}</Text>
    </Pressable>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FAF7F2", padding: 20, justifyContent: "center", gap: 20 },
  center: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24, gap: 8 },
  progress: { textAlign: "center", fontSize: 13, color: "#2A151366" },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#2A151314",
    paddingVertical: 48,
    paddingHorizontal: 24,
    alignItems: "center",
    minHeight: 220,
    justifyContent: "center",
  },
  esRow: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10 },
  es: { fontSize: 26, fontWeight: "700", color: "#2A1513", textAlign: "center", flexShrink: 1 },
  speakerBtn: { padding: 6 },
  speakerIcon: { fontSize: 20 },
  divider: { width: 40, height: 1, backgroundColor: "#2A151322", marginVertical: 16 },
  en: { fontSize: 18, color: "#2A1513cc", textAlign: "center" },
  pos: { fontSize: 13, color: "#2A151366", marginTop: 6, fontStyle: "italic" },
  tapHint: { marginTop: 16, fontSize: 13, color: "#2A151355" },
  gradeRow: { flexDirection: "row", gap: 8, justifyContent: "center" },
  gradeButton: { flex: 1, borderWidth: 1.5, borderRadius: 10, paddingVertical: 12, alignItems: "center" },
  gradeButtonText: { fontWeight: "700", fontSize: 13 },
  emptyTitle: { fontSize: 18, fontWeight: "700", color: "#2A1513" },
  emptyBody: { fontSize: 14, color: "#2A151399", textAlign: "center" },
  example: { marginTop: 16, gap: 4 },
  exampleEs: { fontSize: 16, color: "#2A1513", textAlign: "center" },
  exampleEn: { fontSize: 14, color: "#2A151377", textAlign: "center" },
  decksLink: { alignSelf: "center", padding: 10 },
  decksLinkText: { color: "#8B0000", fontWeight: "700" },
});
