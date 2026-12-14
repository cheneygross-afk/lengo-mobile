import { useCallback, useState } from "react";
import { View, Text, Pressable, StyleSheet, ScrollView } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { card, cardShadow, colors, fonts } from "@/ui/theme";
import type { AppStackParamList } from "@/navigation/types";
import { LESSON_SOURCES, type LessonModuleKey } from "@/lib/lessons/registry";
import { getCompletedMap } from "@/lib/lessons/completion";
import { ZH_MODULES } from "@/lib/lessons/zh";
import { readJSON } from "@/lib/storage/asyncStore";
import { ZH_PLACEMENT_KEY, type SavedPlacement } from "@/screens/ChinesePlacementScreen";

type Props = NativeStackScreenProps<AppStackParamList, "ChineseLevels">;

// The Chinese beta's level picker -- mirrors the website's /lessons/zh
// page. Module names and descriptions come from lessons/zh/index.ts
// (synced from the website), so a new module only needs its registry key.
const MODULES = ZH_MODULES.map((m) => ({ ...m, key: `zh-${m.path}` as LessonModuleKey })).filter(
  (m) => m.key in LESSON_SOURCES
);

export default function ChineseLevelsScreen({ navigation }: Props) {
  const [completed, setCompleted] = useState<Record<string, number>>({});
  const [placement, setPlacement] = useState<SavedPlacement | null>(null);

  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      Promise.all(MODULES.map((m) => getCompletedMap(LESSON_SOURCES[m.key].levelPath))).then((maps) => {
        if (cancelled) return;
        const next: Record<string, number> = {};
        MODULES.forEach((m, i) => {
          next[m.key] = Object.keys(maps[i]).filter((slug) => maps[i][slug]).length;
        });
        setCompleted(next);
      });
      readJSON<SavedPlacement | null>(ZH_PLACEMENT_KEY, null).then((p) => {
        if (!cancelled) setPlacement(p);
      });
      return () => {
        cancelled = true;
      };
    }, [])
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.subtitle}>Bite-sized, self-paced lessons. Start with pinyin and tones.</Text>
      <Pressable accessibilityLabel="Today's review, Topics from finished lessons, back when they're due." accessibilityRole="button" style={styles.reviewCard} onPress={() => navigation.navigate("ChineseReview")}>
        <Text style={styles.reviewTitle}>Today&apos;s review →</Text>
        <Text style={styles.reviewBody}>Topics from finished lessons, back when they&apos;re due.</Text>
      </Pressable>
      <Pressable accessibilityLabel={`Placement test, ${placement ? `Your placement: start at ${placement.name}. Take it again any time.` : "Not sure where to start? Find your level."}`} accessibilityRole="button" style={styles.reviewCard} onPress={() => navigation.navigate("ChinesePlacement")}>
        <Text style={styles.reviewTitle}>Placement test →</Text>
        <Text style={styles.reviewBody}>
          {placement ? `Your placement: start at ${placement.name}. Take it again any time.` : "Not sure where to start? Find your level."}
        </Text>
      </Pressable>
      <View style={styles.cards}>
        {MODULES.map((mod) => (
          <Pressable accessibilityLabel={`${mod.name}, ${mod.description}, ${completed[mod.key] ?? 0} of ${LESSON_SOURCES[mod.key].lessons.length} completed`} accessibilityRole="button"
            key={mod.key}
            style={styles.card}
            onPress={() => navigation.navigate("LessonList", { moduleKey: mod.key })}
          >
            <View style={styles.cardTop}>
              <Text style={styles.cardName}>{mod.name}</Text>
            </View>
            <Text style={styles.cardDescription}>{mod.description}</Text>
            <Text style={styles.cardMeta}>
              {completed[mod.key] ?? 0} of {LESSON_SOURCES[mod.key].lessons.length} completed
            </Text>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, paddingBottom: 40 },
  subtitle: { fontSize: 15, lineHeight: 21, color: colors.inkSoft, marginBottom: 20 },
  cards: { gap: 14 },
  reviewCard: { ...card, borderRadius: 18, padding: 16, backgroundColor: colors.seaSoft, borderColor: "#1F6F7833", marginBottom: 14 },
  reviewTitle: { fontFamily: fonts.display, fontSize: 18, color: colors.sea },
  reviewBody: { fontSize: 13.5, color: colors.inkSoft, marginTop: 2 },
  card: { ...card, padding: 18, paddingLeft: 20, borderLeftWidth: 5, borderLeftColor: colors.saffron },
  cardTop: { flexDirection: "row", flexWrap: "wrap", alignItems: "baseline", gap: 8, marginBottom: 6 },
  cardCode: { fontFamily: fonts.display, fontSize: 21, color: colors.foreground },
  cardName: { fontSize: 14, color: colors.inkSoft, flexShrink: 1 },
  cardDescription: { fontSize: 14, color: colors.inkSoft, lineHeight: 20, marginBottom: 10 },
  cardMeta: { fontSize: 12, fontWeight: "600", color: colors.inkMuted },
});
