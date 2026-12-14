import { useCallback, useState } from "react";
import { View, Text, FlatList, Pressable, StyleSheet } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { AppStackParamList } from "@/navigation/types";
import { SPANISH_PROGRESS_TRACKS, spanishCourse, spanishStep } from "@/lib/lessons/newCourseLessons";
import { getReviewSlugs, removeFromReview } from "@/lib/lessons/review";
import { FRENCH_LEVEL_PATHS } from "@/lib/lessons/french";
import { GERMAN_LEVEL_PATHS } from "@/lib/lessons/german";
import { PORTUGUESE_LEVEL_PATHS } from "@/lib/lessons/portuguese";
import { KOREAN_LEVEL_PATHS } from "@/lib/lessons/korean";
import { ITALIAN_LEVEL_PATHS } from "@/lib/lessons/italian";
import { loadLazyLevel } from "@/lib/lessons/lazyLevels";
import { REMOTE_COURSE_LEVELS } from "@/lib/lessons/remoteCourses";

// A saved lesson as the list shows and opens it. `newStep` is set for a
// Spanish lesson: the step of the course it opens.
type Saved = { lesson: { slug: string; title: string; summary?: string }; levelPath: string; newStep?: string };

// Courses whose levels load on demand; their lessons open by levelPath.
const LAZY_LANGS = new Set(["fr", "de", "pt", "ko", "it", "ja", "zh", "en"]);

/** A course's saved lessons, with the levelPath each was saved under. */
async function loadSaved(lang: string): Promise<Saved[]> {
  if (LAZY_LANGS.has(lang)) {
    // French, German, Portuguese, Korean and Italian slugs can repeat a Spanish one, so each
    // is looked up in its own level (loaded only when something there was saved).
    const levelPaths: string[] =
      lang === "ja" || lang === "zh" || lang === "en"
        ? REMOTE_COURSE_LEVELS[lang].map((l) => l.levelPath)
        : lang === "fr"
        ? FRENCH_LEVEL_PATHS
        : lang === "de"
          ? GERMAN_LEVEL_PATHS
          : lang === "pt"
            ? PORTUGUESE_LEVEL_PATHS
            : lang === "ko"
              ? KOREAN_LEVEL_PATHS // Hangul ... Mastery and the Culture module
              : ITALIAN_LEVEL_PATHS; // Beginner ... Mastery and the Culture module
    const lists = await Promise.all(levelPaths.map((lp) => getReviewSlugs(lp)));
    const out: Saved[] = [];
    for (const [i, levelPath] of levelPaths.entries()) {
      if (!lists[i].length) continue;
      const data = await loadLazyLevel(levelPath);
      if (!data) continue;
      for (const slug of lists[i]) {
        const lesson = data.lessons.find((l) => l.slug === slug);
        if (lesson) out.push({ lesson, levelPath });
      }
    }
    return out;
  }
  // Spanish: the saved slugs that are steps of the course, named from its
  // outline (no lesson text is fetched just to list them). A slug saved from
  // the course the app used to carry that isn't a step any more is left out;
  // it stays saved and nothing breaks.
  const course = await spanishCourse();
  if (!course) return [];
  // The six levels, then the bonus level's tracks.
  const lists = await Promise.all(SPANISH_PROGRESS_TRACKS.map((lp) => getReviewSlugs(lp)));
  const out: Saved[] = [];
  for (const [i, levelPath] of SPANISH_PROGRESS_TRACKS.entries()) {
    for (const slug of lists[i]) {
      const step = spanishStep(course, slug, levelPath);
      if (step) out.push({ lesson: { slug: step.slug, title: step.title }, levelPath, newStep: step.key });
    }
  }
  return out;
}

type Props = NativeStackScreenProps<AppStackParamList, "Review">;

// Screen 7: lessons a learner added to review from the lesson-complete
// screen, so they can find and retry them later without hunting through
// the full lesson list. Shared screen component across every track
// (Spanish + the Japanese beta's modules), but each track's review list
// is disjoint -- review is stored per levelPath (see lessons/review.ts),
// and this only reads the level paths belonging to the language passed
// in, the same "es"/"ja" split Flashcards and Home already use, rather
// than merging Spanish and Japanese into one list.
export default function ReviewListScreen({ navigation, route }: Props) {
  const lang = route.params?.lang ?? "es";
  const [lessons, setLessons] = useState<Saved[]>([]);

  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      loadSaved(lang).then((found) => {
        if (!cancelled) setLessons(found);
      });
      return () => {
        cancelled = true;
      };
    }, [lang])
  );

  async function handleRemove(item: Saved) {
    setLessons((prev) => prev.filter((l) => !(l.lesson.slug === item.lesson.slug && l.levelPath === item.levelPath)));
    await removeFromReview(item.levelPath, item.lesson.slug);
  }

  if (lessons.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyTitle}>Nothing here yet</Text>
        <Text style={styles.emptyBody}>
          After you finish a lesson, tap "Add to review" to save it here and try it again later.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{lessons.length} lesson{lessons.length === 1 ? "" : "s"} saved for review</Text>
      <FlatList
        data={lessons}
        keyExtractor={(item) => `${item.levelPath}/${item.lesson.slug}`}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Pressable accessibilityLabel={item.lesson.summary ? `${item.lesson.title}, ${item.lesson.summary}` : item.lesson.title} accessibilityRole="button"
              style={styles.rowBody}
              onPress={() =>
                navigation.navigate(
                  "LessonRunner",
                  { slug: item.lesson.slug, levelPath: item.levelPath, ...(item.newStep ? { newStep: item.newStep } : {}) }
                )
              }
            >
              <Text style={styles.rowTitle}>{item.lesson.title}</Text>
              {!!item.lesson.summary && (
                <Text style={styles.rowSummary} numberOfLines={2}>
                  {item.lesson.summary}
                </Text>
              )}
            </Pressable>
            <Pressable accessibilityLabel="Remove" accessibilityRole="button" style={styles.removeBtn} onPress={() => handleRemove(item)} hitSlop={8}>
              <Text style={styles.removeBtnText}>Remove</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FAF7F2" },
  header: {
    padding: 16,
    paddingBottom: 4,
    fontSize: 13,
    color: "#2A151399",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  list: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 24 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: "#2A151312",
    marginBottom: 10,
  },
  rowBody: { flex: 1 },
  rowTitle: { fontSize: 16, fontWeight: "600", color: "#2A1513" },
  rowSummary: { fontSize: 13, color: "#2A151399", marginTop: 2 },
  removeBtn: { paddingVertical: 6, paddingHorizontal: 8 },
  removeBtnText: { color: "#dc2626", fontSize: 12, fontWeight: "600" },
  emptyContainer: { flex: 1, backgroundColor: "#FAF7F2", alignItems: "center", justifyContent: "center", padding: 32 },
  emptyTitle: { fontSize: 18, fontWeight: "700", color: "#2A1513", marginBottom: 8 },
  emptyBody: { fontSize: 14, color: "#2A151399", textAlign: "center", lineHeight: 20 },
});
