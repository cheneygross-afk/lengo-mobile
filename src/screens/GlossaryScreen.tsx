import { levelName, withLevelNames } from "@/lib/levelNames";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { View, Text, TextInput, Pressable, FlatList, StyleSheet } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { AppStackParamList } from "@/navigation/types";
import { isSpanishTrack } from "@/lib/lessons/newCourseLessons";
import TapText from "@/components/TapText";
import { SPANISH_LANG } from "@/lib/speech";
import { GLOSSARY_ENTRIES, GLOSSARY_SOURCES } from "@/lib/glossary/data";
import { makeGlossary, sourceLabel, type GlossaryHit } from "@/lib/glossary/search";
import { specFor } from "@/lib/conjugation/conjugate";
import { warmUpLookup } from "@/lib/conjugation/lookup";
import {
  buildCustomFlashcardEntry,
  buildFlashcardEntry,
  loadFlashcards,
  makeFlashcardId,
  saveFlashcards,
  type FlashcardEntry,
} from "@/lib/flashcards/store";

type Props = NativeStackScreenProps<AppStackParamList, "Glossary">;

const BRAND = "#8B0000";
const LEVELS = ["All", "A1", "A2", "B1", "B2", "C1", "C2"];

function verbOf(es: string): string | null {
  const w = es.trim().toLowerCase();
  if (!/^[a-záéíóúñ]+$/.test(w)) return null;
  return specFor(w.endsWith("se") ? w.slice(0, -2) : w) ? w : null;
}

function cardId(e: GlossaryHit): string {
  const src = e.sources[0];
  return src ? makeFlashcardId(src.slug, e.es) : `glossary::${e.es.toLowerCase()}`;
}

// Mobile port of the website's /glossary page: every word and phrase the
// lessons and stories teach, searchable in Spanish or English.
export default function GlossaryScreen({ navigation }: Props) {
  const glossary = useMemo(() => makeGlossary(GLOSSARY_SOURCES, GLOSSARY_ENTRIES), []);
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState("All");
  const [cards, setCards] = useState<Record<string, FlashcardEntry>>({});
  const deferred = useDeferredValue(query);

  useEffect(() => {
    void loadFlashcards().then(setCards);
    // Searching a conjugated verb ("tuvimos") uses the verb-form index; build
    // it once the screen is up so the first search doesn't pause.
    const t = setTimeout(warmUpLookup, 400);
    return () => clearTimeout(t);
  }, []);

  const hits = useMemo(() => {
    if (!deferred.trim()) return [];
    const all = glossary.search(deferred, 200);
    return (level === "All" ? all : all.filter((e) => e.level === level || (level === "C1" && e.level === "C1/C2"))).slice(0, 60);
  }, [glossary, deferred, level]);

  async function save(e: GlossaryHit) {
    const all = await loadFlashcards();
    const id = cardId(e);
    if (!all[id]) {
      const en = e.senses.join("; ");
      const src = e.sources[0];
      all[id] = src
        ? buildFlashcardEntry({
            lessonSlug: src.slug,
            lessonTitle: src.title,
            es: e.es,
            en,
            // Flashcards group by lesson level, which has no "C1/C2" for stories.
            level: src.kind === "story" && src.level === "C1/C2" ? "C1" : src.level,
            levelPath: src.levelPath,
          })
        : { ...buildCustomFlashcardEntry({ es: e.es, en, level: e.level, note: "Glossary" }), id };
      await saveFlashcards(all);
    }
    setCards({ ...all });
  }

  return (
    <FlatList
      style={s.flex}
      contentContainerStyle={s.content}
      keyboardShouldPersistTaps="handled"
      data={hits}
      keyExtractor={(e) => `${e.es}|${e.level}`}
      ListHeaderComponent={
        <View>
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Spanish or English (accents optional)"
            autoCapitalize="none"
            autoCorrect={false}
            style={s.input}
          />
          <View style={s.chips}>
            {LEVELS.map((lv) => (
              <Pressable accessibilityLabel={`${lv === "All" ? "All levels" : lv}`} accessibilityRole="button" key={lv} onPress={() => setLevel(lv)} style={[s.chip, level === lv && s.chipOn]}>
                <Text style={[s.chipText, level === lv && s.chipTextOn]}>{lv === "All" ? "All levels" : lv}</Text>
              </Pressable>
            ))}
          </View>
          {!deferred.trim() && (
            <Text style={[s.muted, { marginTop: 14 }]}>
              {glossary.entries.length.toLocaleString()} words and phrases from the lessons and stories, with the level
              where you first meet each one. Tap a word to hear it.
            </Text>
          )}
          {deferred.trim() !== "" && hits.length === 0 && <Text style={[s.muted, { marginTop: 14 }]}>Nothing found.</Text>}
        </View>
      }
      ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
      renderItem={({ item: e }) => {
        const verb = verbOf(e.es);
        const saved = !!cards[cardId(e)];
        return (
          <View style={s.card}>
            <View style={s.headRow}>
              <TapText text={e.es} lang={SPANISH_LANG} mode="target" style={s.es} />
              <Text style={s.badge}>First met: {withLevelNames(e.level)}</Text>
            </View>
            {e.formOf && e.formOf !== e.es ? (
              <Text style={s.small}>
                <TapText text={deferred.trim()} lang={SPANISH_LANG} mode="target" /> is a form of{" "}
                <TapText text={e.formOf} lang={SPANISH_LANG} mode="target" />
              </Text>
            ) : null}
            <Text style={[s.meaning, { marginTop: 4 }]}>
              {e.def ? <Text style={s.small}>(definición) </Text> : null}
              <TapText text={e.senses.join("; ")} lang={SPANISH_LANG} mode={e.def ? "target" : "english"} style={s.meaning} />
            </Text>
            {e.sources.map((src) => (
              <Pressable accessibilityLabel={`${sourceLabel(src)}`} accessibilityRole="button"
                key={`${src.kind}:${src.slug}`}
                onPress={() =>
                  src.kind === "lesson"
                    ? // Opens the lesson's step of the Spanish course, or the course at that level when it has none.
                      navigation.navigate("LessonRunner", isSpanishTrack(src.levelPath) ? { slug: src.slug, levelPath: src.levelPath } : { slug: src.slug })
                    : navigation.navigate("StoryReader", { slug: src.slug })
                }
              >
                <Text style={s.source}>{sourceLabel(src)}</Text>
              </Pressable>
            ))}
            <View style={s.actions}>
              <Pressable accessibilityLabel={`${saved ? "Saved to flashcards" : "Save to flashcards"}`} accessibilityRole="button" onPress={() => void save(e)} disabled={saved} style={[s.action, saved && { opacity: 0.6 }]}>
                <Text style={s.actionText}>{saved ? "Saved to flashcards" : "Save to flashcards"}</Text>
              </Pressable>
              {verb && (
                <Pressable accessibilityLabel="Conjugate" accessibilityRole="button" onPress={() => navigation.navigate("Conjugation", { verb })} style={s.action}>
                  <Text style={s.actionText}>Conjugate</Text>
                </Pressable>
              )}
            </View>
          </View>
        );
      }}
    />
  );
}

const s = StyleSheet.create({
  flex: { flex: 1, backgroundColor: "#FAF7F2" },
  content: { padding: 20, paddingBottom: 60 },
  input: {
    borderWidth: 1,
    borderColor: "#2A151333",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: "#fff",
    color: "#2A1513",
  },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 10, marginBottom: 12 },
  chip: { borderWidth: 1, borderColor: "#2A151322", borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6, backgroundColor: "#fff" },
  chipOn: { backgroundColor: BRAND, borderColor: BRAND },
  chipText: { fontSize: 13, color: "#2A1513" },
  chipTextOn: { color: "#fff", fontWeight: "700" },
  muted: { fontSize: 14, color: "#2A151399" },
  small: { fontSize: 12, color: "#2A151380" },
  card: { borderWidth: 1, borderColor: "#2A151318", borderRadius: 14, padding: 14, backgroundColor: "#fff" },
  headRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", gap: 8 },
  es: { fontSize: 18, fontWeight: "700", color: "#2A1513", flexShrink: 1 },
  badge: {
    fontSize: 11,
    color: "#2A151399",
    borderWidth: 1,
    borderColor: "#2A151333",
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 2,
    overflow: "hidden",
  },
  meaning: { fontSize: 15, color: "#2A1513cc" },
  source: { fontSize: 13, color: "#2A151399", textDecorationLine: "underline", marginTop: 6 },
  actions: { flexDirection: "row", gap: 10, marginTop: 12, flexWrap: "wrap" },
  action: { borderWidth: 1, borderColor: "#2A151322", borderRadius: 8, paddingHorizontal: 12, paddingVertical: 7 },
  actionText: { fontSize: 13, color: "#2A1513", fontWeight: "600" },
});
