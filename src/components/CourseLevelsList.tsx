// The level picker shared by the French, German and Brazilian Portuguese
// courses (app review 2026-12-10: these were three copies of one screen).
// It mirrors the website's /lessons/<course> page and SpanishLevelsScreen:
// Beginner through Mastery (and a culture module where the course has
// one), with a "Continue" card for where the learner left off. Each
// level's lessons load on demand, so counts come from the course's small
// index (remoteLevels.ts) and fill in as they load.
import { useCallback, useState } from "react";
import { View, Text, Pressable, StyleSheet, ScrollView } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import ProgressBar from "@/ui/ProgressBar";
import { card, cardShadow, colors, fonts, levelColor } from "@/ui/theme";
import type { AppStackParamList } from "@/navigation/types";
import { getCompletedMap, syncCompletedMapFromCloud } from "@/lib/lessons/completion";
import { displayTitle } from "@/lib/lessons/levels";
import { loadCourseIndex } from "@/lib/lessons/remoteLevels";
import type { Lesson } from "@/lib/lessons/types";
import type { ModuleUnit } from "@/lib/lessons/registry";
import TapText from "@/components/TapText";
import type { SpeechLang } from "@/lib/speech";

type Nav = Pick<NativeStackNavigationProp<AppStackParamList>, "navigate">;

/** bonus: a module after the levels, shown with the website's "Bonus" badge and in its teal. */
type LevelInfo<K extends string> = { key: K; levelPath: string; label: string; exam: string | null; description: string; bonus?: boolean };

export type LevelsKit<K extends string> = {
  /** "fr", "de", "pt": the course's app-content folder and levelPath prefix. */
  course: string;
  levels: LevelInfo<K>[];
  loadLevel: (key: K) => Promise<{ lessons: Lesson[] }>;
  nextLesson: (completedByLevel: Record<string, Record<string, boolean>>) => Promise<{ level: LevelInfo<K>; lesson: Lesson; unit: ModuleUnit | undefined } | null>;
  subtitle: string;
  openLevel: (nav: Nav, key: K) => void;
  /** Level descriptions with words in the language can be tapped to hear them. */
  descriptionLang?: SpeechLang;
};

type Next = { levelPath: string; label: string; lesson: Lesson; title: string; unitLabel?: string };

export default function CourseLevelsList<K extends string>({ kit, navigation }: { kit: LevelsKit<K>; navigation: Nav }) {
  // Required lessons done / in each level; undefined until that level loads.
  const [counts, setCounts] = useState<Partial<Record<string, { done: number; total: number }>>>({});
  // undefined while working it out, null once A1-C2 are all done.
  const [next, setNext] = useState<Next | null | undefined>(undefined);

  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      const load = async (read: (levelPath: string) => Promise<Record<string, boolean>>) => {
        const maps = await Promise.all(kit.levels.map((l) => read(l.levelPath)));
        if (cancelled) return;
        const byPath = Object.fromEntries(kit.levels.map((l, i) => [l.levelPath, maps[i]])) as Record<string, Record<string, boolean>>;
        // Counts come from the course's small index (remoteLevels.ts), not
        // from the levels themselves, so opening this screen doesn't
        // download every level.
        const index = await loadCourseIndex(kit.course);
        if (cancelled) return;
        if (index) {
          const entries = kit.levels.map((level) => {
            const required = index[level.key]?.required ?? [];
            const done = required.filter((slug) => byPath[level.levelPath]?.[slug]).length;
            return [level.key, { done, total: required.length }] as const;
          });
          setCounts(Object.fromEntries(entries));
        }
        const found = await kit.nextLesson(byPath);
        if (cancelled) return;
        if (found) {
          const data = await kit.loadLevel(found.level.key);
          if (cancelled) return;
          setNext({
            levelPath: found.level.levelPath,
            label: found.level.label,
            lesson: found.lesson,
            title: displayTitle(found.lesson, data.lessons),
            unitLabel: found.unit?.label,
          });
        } else setNext(null);
      };
      // Local first, then again once completions from the website (or
      // another device) are merged in, as the Spanish levels do.
      // (A level that can't be downloaded right now just leaves its card
      // without a "Continue"; the lesson list says what to do.)
      void load(getCompletedMap)
        .catch(() => {})
        .then(() => load(syncCompletedMapFromCloud))
        .catch(() => {});
      return () => {
        cancelled = true;
      };
    }, [kit])
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.subtitle}>{kit.subtitle}</Text>
      {next && (
        <Pressable accessibilityLabel={`${next.levelPath === `${kit.course}/a1` && next.lesson.number === 1 ? "Start" : "Continue"} · ${next.label}${next.unitLabel ? ` · ${next.unitLabel}` : ""}, Lesson ${next.lesson.number}: ${next.title}`} accessibilityRole="button"
          style={styles.continueCard}
          onPress={() => navigation.navigate("LessonRunner", { slug: next.lesson.slug, levelPath: next.levelPath })}
        >
          <Text style={styles.continueKicker}>
            {next.levelPath === `${kit.course}/a1` && next.lesson.number === 1 ? "Start" : "Continue"} · {next.label}
            {next.unitLabel ? ` · ${next.unitLabel}` : ""}
          </Text>
          <Text style={styles.continueTitle}>
            Lesson {next.lesson.number}: {next.title} →
          </Text>
        </Pressable>
      )}
      {next === null && <Text style={styles.doneNote}>You've finished every required lesson from beginner to mastery.</Text>}
      <View style={styles.cards}>
        {kit.levels.map((level, i) => {
          const count = counts[level.key];
          const color = level.bonus ? colors.sea : levelColor(i);
          return (
            <Pressable accessibilityLabel={`${level.label}${level.bonus ? ", Bonus" : ""}${level.exam ? `, ${level.exam}` : ""}, ${level.description}, ${count ? `${count.done} of ${count.total} required completed` : "Loading"}`} accessibilityRole="button"
              key={level.key}
              style={[styles.card, { borderLeftColor: color }]}
              onPress={() => kit.openLevel(navigation, level.key)}
            >
              <View style={styles.cardTop}>
                <Text style={styles.cardName}>{level.label}</Text>
                {level.exam ? <Text style={styles.cardExam}>{level.exam}</Text> : null}
                {level.bonus ? <Text style={styles.cardExam}>Bonus</Text> : null}
              </View>
              {kit.descriptionLang ? (
                <TapText text={level.description} lang={kit.descriptionLang} mode="mixed" style={styles.cardDescription} />
              ) : (
                <Text style={styles.cardDescription}>{level.description}</Text>
              )}
              <ProgressBar done={count?.done ?? 0} total={count?.total ?? 0} color={color} />
              <Text style={styles.cardMeta}>
                {count ? `${count.done} of ${count.total} required completed` : "Loading…"}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, paddingBottom: 40 },
  subtitle: { fontSize: 15, lineHeight: 21, color: colors.inkSoft, marginBottom: 20 },
  continueCard: { backgroundColor: colors.foreground, borderRadius: 20, padding: 18, marginBottom: 22, overflow: "hidden", ...cardShadow },
  continueKicker: { fontSize: 11, fontWeight: "700", letterSpacing: 1, textTransform: "uppercase", color: colors.saffronSoft },
  continueTitle: { fontFamily: fonts.display, fontSize: 19, lineHeight: 25, color: "#fff", marginTop: 6 },
  doneNote: { fontSize: 14, color: "#15803d", fontWeight: "600", marginBottom: 20 },
  cards: { gap: 14 },
  card: { ...card, padding: 18, paddingLeft: 20, borderLeftWidth: 5, borderLeftColor: colors.saffron },
  cardTop: { flexDirection: "row", flexWrap: "wrap", alignItems: "baseline", gap: 8, marginBottom: 6 },
  cardName: { fontFamily: fonts.display, fontSize: 21, color: colors.ink, flexShrink: 1 },
  cardExam: { fontSize: 12, fontWeight: "700", color: colors.sea },
  cardDescription: { fontSize: 14, color: colors.inkSoft, lineHeight: 20, marginBottom: 12 },
  cardMeta: { fontSize: 12, fontWeight: "600", color: colors.inkMuted, marginTop: 8 },
});
