// Phrase of the day (src/lib/dialects; the website's TodaysPhrase.tsx):
// the learner picks a dialect and gets one phrase from it each day, with
// audio, its meaning and "Add to flashcards" (which puts it in Today's
// review). On Home right under Continue, and on the Phrase screen, which
// also lists the past week's phrases.
import { useCallback, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { dialectsFor, findDialect, phraseCardBack, phraseCardSource, phraseCardTitle, phraseForDay, recentPhrases, type Dialect, type DialectPhrase } from "@/lib/dialects";
import { loadDialectChoices, setDialectChoice } from "@/lib/dialectChoice";
import { speak, type SpeechLang } from "@/lib/speech";
import FlashcardStarButton from "@/components/FlashcardStarButton";
import { Icon } from "@/ui/Icon";
import { card, colors, fonts } from "@/ui/theme";

const COURSE_LANG: Record<string, SpeechLang> = { es: "es-ES", fr: "fr-FR", pt: "pt-BR", de: "de-DE", ja: "ja-JP", ko: "ko-KR", zh: "zh-CN", en: "en-US" };
// Voices the app can ask for by name; the rest fall back to the course's.
const APP_VOICES = new Set<string>(["es-ES", "es-US", "fr-FR", "pt-BR", "de-DE", "ja-JP", "ko-KR", "zh-CN", "en-US", "it-IT"]);

function say(course: string, dialect: Dialect, phrase: DialectPhrase) {
  const exact = APP_VOICES.has(dialect.speech) ? (dialect.speech as SpeechLang) : undefined;
  speak(phrase.text, COURSE_LANG[course] ?? "es-ES", 1, undefined, exact);
}

function starCard(course: string, dialect: Dialect, phrase: DialectPhrase) {
  return {
    source: phraseCardSource(course, dialect),
    sourceTitle: phraseCardTitle(dialect),
    es: phrase.text,
    en: phraseCardBack(phrase),
    level: "",
    levelPath: course === "es" ? "" : course,
  };
}

function Speaker({ onPress, small = false }: { onPress: () => void; small?: boolean }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel="Hear it" style={({ pressed }) => [small ? s.speakerSmall : s.speaker, pressed && s.pressed]}>
      <Icon name="volume" size={small ? 16 : 20} color={colors.ink} strokeWidth={2} />
    </Pressable>
  );
}

/** Reads the learner's choice each time the screen comes into view. */
function useDialect(course: string) {
  const [choice, setChoice] = useState<string | null | undefined>(undefined);
  useFocusEffect(
    useCallback(() => {
      let live = true;
      void loadDialectChoices().then((c) => live && setChoice(c[course] ?? null));
      return () => {
        live = false;
      };
    }, [course])
  );
  return [findDialect(course, choice), choice === undefined, setChoice] as const;
}

export default function PhraseOfTheDay({ course, showEarlier = false, onMore, compact = false }: {
  course: string;
  showEarlier?: boolean;
  onMore?: () => void;
  /** Home: before a dialect is chosen, one short line instead of the whole
   * 8-way choice right under the Start button. */
  compact?: boolean;
}) {
  const [dialect, loading, setChoice] = useDialect(course);
  const [picking, setPicking] = useState(false);
  if (dialectsFor(course).length === 0 || loading) return null;
  const today = new Date();
  const phrase = dialect ? phraseForDay(dialect, 0, today) : null;

  return (
    <>
      <View style={s.card}>
        <View style={s.headRow}>
          <Text style={s.label}>Phrase of the day{dialect && !picking ? ` · ${dialect.name}` : ""}</Text>
          {!dialect && picking && compact && (
            <Pressable accessibilityLabel="Cancel" accessibilityRole="button" onPress={() => setPicking(false)} hitSlop={8}>
              <Text style={s.link}>Cancel</Text>
            </Pressable>
          )}
          {dialect && (
            <Pressable accessibilityLabel={`${picking ? "Cancel" : "Change dialect"}`} accessibilityRole="button" onPress={() => setPicking(!picking)} hitSlop={8}>
              <Text style={s.link}>{picking ? "Cancel" : "Change dialect"}</Text>
            </Pressable>
          )}
        </View>
        {compact && !dialect && !picking ? (
          <Pressable accessibilityLabel="One everyday phrase a day, from the country you pick., Pick" accessibilityRole="button" onPress={() => setPicking(true)} style={({ pressed }) => [s.compactRow, pressed && s.pressed]}>
            <Text style={[s.body, s.flex]}>One everyday phrase a day, from the country you pick.</Text>
            <Text style={s.link}>Pick →</Text>
          </Pressable>
        ) : !dialect || picking || !phrase ? (
          <>
            <Text style={s.body}>Choose a dialect. You’ll get one phrase from it every day.</Text>
            <View style={s.grid}>
              {dialectsFor(course).map((d) => (
                <Pressable accessibilityLabel={d.where !== d.name ? `${d.name}, ${d.where}` : d.name}
                  key={d.id}
                  onPress={() => {
                    void setDialectChoice(course, d.id);
                    setChoice(d.id);
                    setPicking(false);
                  }}
                  style={({ pressed }) => [s.tile, dialect?.id === d.id && s.tileOn, pressed && s.pressed]}
                  accessibilityRole="button"
                >
                  <Text style={s.tileName}>{d.name}</Text>
                  {d.where !== d.name && <Text style={s.tileWhere} numberOfLines={2}>{d.where}</Text>}
                </Pressable>
              ))}
            </View>
          </>
        ) : (
          <>
            <View style={s.phraseRow}>
              <Speaker onPress={() => say(course, dialect, phrase)} />
              <Pressable accessibilityLabel={`Hear it: ${phrase.text}, ${phrase.meaning}`} accessibilityRole="button" style={s.flex} onPress={() => say(course, dialect, phrase)}>
                <Text style={s.phrase}>{phrase.text}</Text>
                {phrase.reading && <Text style={s.reading}>{phrase.reading}</Text>}
                <Text style={s.meaning}>{phrase.meaning}</Text>
                <Text style={s.note}>{phrase.note}</Text>
              </Pressable>
            </View>
            <View style={s.actions}>
              <FlashcardStarButton key={phrase.text} card={starCard(course, dialect, phrase)} />
              {onMore && (
                <Pressable accessibilityLabel="Earlier phrases" accessibilityRole="button" onPress={onMore} hitSlop={8} style={s.more}>
                  <Text style={s.link}>Earlier phrases</Text>
                </Pressable>
              )}
            </View>
          </>
        )}
      </View>

      {showEarlier && dialect && !picking && (
        <View style={s.earlier}>
          <Text style={s.sectionTitle}>Earlier this week</Text>
          {recentPhrases(dialect, 7, today)
            .slice(1)
            .map(({ daysAgo, phrase: p }) => (
              <View key={daysAgo} style={s.row}>
                <View style={s.phraseRow}>
                  <Speaker small onPress={() => say(course, dialect, p)} />
                  <View style={s.flex}>
                    <Text style={s.rowText}>{p.text}</Text>
                    {p.reading && <Text style={s.reading}>{p.reading}</Text>}
                    <Text style={s.rowMeaning}>{p.meaning}</Text>
                  </View>
                </View>
                <FlashcardStarButton key={p.text} card={starCard(course, dialect, p)} />
              </View>
            ))}
          <Text style={s.foot}>Phrases you add come back in Today’s review.</Text>
        </View>
      )}
    </>
  );
}

const s = StyleSheet.create({
  compactRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  card: { ...card, padding: 18, gap: 10 },
  headRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" },
  label: { fontSize: 12, letterSpacing: 0.8, textTransform: "uppercase", color: colors.inkMuted, fontWeight: "600" },
  link: { fontSize: 14, color: colors.ink, textDecorationLine: "underline", fontWeight: "600" },
  body: { fontSize: 15, color: colors.ink },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  tile: { width: "48.5%", minHeight: 64, borderRadius: 12, borderWidth: 1, borderColor: "#2A151326", paddingHorizontal: 12, paddingVertical: 10 },
  tileOn: { borderColor: colors.ink, backgroundColor: "#2A15130A" },
  tileName: { fontSize: 15, fontWeight: "700", color: colors.ink },
  tileWhere: { fontSize: 12, color: colors.inkSoft, marginTop: 2 },
  phraseRow: { flexDirection: "row", gap: 12, alignItems: "flex-start" },
  flex: { flex: 1 },
  speaker: { width: 40, height: 40, borderRadius: 20, borderWidth: 1, borderColor: "#2A151326", alignItems: "center", justifyContent: "center" },
  speakerSmall: { width: 32, height: 32, borderRadius: 16, borderWidth: 1, borderColor: "#2A151326", alignItems: "center", justifyContent: "center" },
  phrase: { fontFamily: fonts.display, fontSize: 24, lineHeight: 30, color: colors.ink },
  reading: { fontSize: 13, color: colors.inkSoft },
  meaning: { fontSize: 17, color: colors.ink, marginTop: 4 },
  note: { fontSize: 13, color: colors.inkSoft, marginTop: 4 },
  actions: { flexDirection: "row", alignItems: "center", gap: 16, flexWrap: "wrap" },
  more: { marginTop: 8 },
  earlier: { marginTop: 22, gap: 10 },
  sectionTitle: { fontFamily: fonts.display, fontSize: 22, color: colors.ink },
  row: { ...card, padding: 14 },
  rowText: { fontSize: 16, fontWeight: "700", color: colors.ink },
  rowMeaning: { fontSize: 14, color: colors.inkSoft },
  foot: { fontSize: 13, color: colors.inkSoft, marginTop: 4 },
  pressed: { opacity: 0.7 },
});
