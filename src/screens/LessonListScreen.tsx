import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from "react";
import { View, Text, SectionList, Pressable, StyleSheet } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { card, cardShadow, colors, fonts } from "@/ui/theme";
import type { AppStackParamList } from "@/navigation/types";
import type { Lesson } from "@/lib/lessons/types";
import { ALL_LEVEL_PATHS, LESSON_SOURCES, isLessonModuleKey, type LessonModuleKey, type LessonSource, type ModuleUnit } from "@/lib/lessons/registry";
import { isSpanishTrack } from "@/lib/lessons/newCourseLessons";
import { getCompletedMap, syncCompletedMapFromCloud } from "@/lib/lessons/completion";
import { displayTitle, firstIncompleteRequired, requiredLessons } from "@/lib/lessons/levels";
import { useSpanishVariety } from "@/lib/spanishVariety";
import { isSpanishLessonLevel } from "@/lib/lessons/registry";
import { scrubTitle, scrubVosotros, touchesVosotros } from "@/lib/vosotros";
import { VOSOTROS_ONLY_LESSONS } from "@/lib/vosotrosOnlyLessons";
import { getPendingReviewBatch, type PendingReviewBatch } from "@/lib/lessons/reviewCadence";
import { parseDurationMinutes, formatMinutes } from "@/lib/duration";
import ConceptCanDoCard from "@/components/ConceptCanDoCard";
import { frenchLevelIfLoaded, frenchLevelInfo, loadFrenchLevel } from "@/lib/lessons/french";
import { germanLevelIfLoaded, germanLevelInfo, loadGermanLevel } from "@/lib/lessons/german";
import { loadPortugueseLevel, portugueseLevelIfLoaded, portugueseLevelInfo } from "@/lib/lessons/portuguese";
import { koreanLevelIfLoaded, koreanLevelInfo, loadKoreanLevel } from "@/lib/lessons/korean";
import { italianLevelIfLoaded, italianLevelInfo, loadItalianLevel } from "@/lib/lessons/italian";
import { loadRemoteCourseLevel, remoteCourseLevelIfLoaded, remoteLevelInfo } from "@/lib/lessons/remoteCourses";
import LevelDownload from "@/components/LevelDownload";
import { planCovers, useAuth } from "@/lib/auth/AuthContext";
import { courseOfLevelPath } from "@/lib/courses";
import { freeSlugs } from "@/lib/freeLessons";

// A French, German or Portuguese level, loaded on demand (lessons/french.ts,
// lessons/german.ts, lessons/portuguese.ts).
type LazyLevelData = { levelPath: string; lessons: Lesson[]; units: ModuleUnit[] };

type Props = NativeStackScreenProps<AppStackParamList, "LessonList">;

// One row in a unit: a lesson, the unit's "Test out" button, or the
// toggle for its folded Extra Practice lessons.
type Row =
  | { kind: "lesson"; lesson: Lesson }
  | { kind: "testout"; unit: ModuleUnit }
  | { kind: "extras"; unit: ModuleUnit; count: number; open: boolean };

type Section = { key: string; unit?: ModuleUnit; title: string; data: Row[] };

// Screen 4: one level's lessons, for every course but Spanish (whose
// course has its own screen, NewCourseScreen; a Spanish link that still
// arrives here is sent on to it). The Chinese beta's modules show their
// assembled units, each collapsible, with its progress and a "Test out"
// quiz drawn from the item bank, and their can-do statements ticked off
// from progress; only the unit holding the next lesson starts open.
// The Japanese beta's modules (see JapaneseLevelsScreen) stay one flat
// list. A French level (route param frenchLevel) or German level
// (germanLevel) or Brazilian Portuguese course level (portugueseLevel) shows
// its units the same way, once its lessons have loaded (lessons/french.ts,
// lessons/german.ts, lessons/portuguese.ts). A Korean level
// (koreanLevel) the same way (lessons/korean.ts); its Hangul module has no
// units, so it's one flat list like the Japanese kana. An Italian course
// level (italianLevel) the same way (lessons/italian.ts).
export default function LessonListScreen({ navigation, route }: Props) {
  const frenchKey = route.params?.frenchLevel ?? null;
  const germanKey = route.params?.germanLevel ?? null;
  const portugueseKey = route.params?.portugueseLevel ?? null;
  const koreanKey = route.params?.koreanLevel ?? null;
  const italianKey = route.params?.italianLevel ?? null;
  // A Japanese, Chinese or English level, by its levelPath ("ja/a1").
  const remoteInfo = remoteLevelInfo(route.params?.levelPath);
  // The French, German or Portuguese level shown, if any: "fr/a1", "de/b2", "pt/c1" ...
  const lazyInfo = frenchKey
    ? frenchLevelInfo(frenchKey)
    : germanKey
      ? germanLevelInfo(germanKey)
      : portugueseKey
        ? portugueseLevelInfo(portugueseKey)
        : koreanKey
          ? koreanLevelInfo(koreanKey)
          : italianKey
            ? italianLevelInfo(italianKey)
            : remoteInfo;
  const lazyLevelPath = lazyInfo?.levelPath ?? null;
  // Spanish has no lesson list here: its course has its own screen
  // (NewCourseScreen). Anything that still asks for a Spanish list -- no
  // module at all, or a key of the older Spanish course that was removed on
  // 2026-12-13 ("a1" ... "c2", "cosas-coloquiales"; an old link or a saved
  // shortcut) -- lands on the course, at that level when it names one.
  const wantedKey: string | undefined = route.params?.moduleKey;
  const spanish = !lazyInfo && !isLessonModuleKey(wantedKey);
  useEffect(() => {
    if (spanish) navigation.replace("NewCourse", isSpanishTrack(wantedKey) ? { level: wantedKey } : undefined);
  }, [spanish, wantedKey, navigation]);
  // Unused for a French or German level (its data comes from lazyData below),
  // and while a Spanish link is being sent on (nothing is drawn then).
  const moduleKey: LessonModuleKey = isLessonModuleKey(wantedKey) ? wantedKey : ALL_LEVEL_PATHS[0];
  const [lazyData, setLazyData] = useState<LazyLevelData | null>(() =>
    frenchKey
      ? frenchLevelIfLoaded(frenchKey) ?? null
      : germanKey
        ? germanLevelIfLoaded(germanKey) ?? null
        : portugueseKey
          ? portugueseLevelIfLoaded(portugueseKey) ?? null
          : koreanKey
            ? koreanLevelIfLoaded(koreanKey) ?? null
            : italianKey
              ? italianLevelIfLoaded(italianKey) ?? null
              : remoteInfo
                ? remoteCourseLevelIfLoaded(remoteInfo.levelPath) ?? null
                : null
  );
  // A level that isn't on the phone yet is downloaded (remoteLevels.ts);
  // failed = it couldn't be, retry = how many times "Try again" was tapped.
  const [loadFailed, setLoadFailed] = useState(false);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    if (!lazyLevelPath || lazyData?.levelPath === lazyLevelPath) return;
    let cancelled = false;
    const load: Promise<LazyLevelData> | null = frenchKey
      ? loadFrenchLevel(frenchKey)
      : germanKey
        ? loadGermanLevel(germanKey)
        : portugueseKey
          ? loadPortugueseLevel(portugueseKey)
          : koreanKey
            ? loadKoreanLevel(koreanKey)
            : italianKey
              ? loadItalianLevel(italianKey)
              : remoteInfo
                ? loadRemoteCourseLevel(remoteInfo.levelPath)
                : null;
    setLoadFailed(false);
    load?.then(
      (data) => {
        if (!cancelled) setLazyData(data);
      },
      () => {
        if (!cancelled) setLoadFailed(true);
      }
    );
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [frenchKey, germanKey, portugueseKey, koreanKey, italianKey, lazyLevelPath, lazyData?.levelPath, retry]);
  const source: Pick<LessonSource, "levelPath" | "title" | "lessons" | "units" | "canDo"> = useMemo(() => {
    if (!lazyInfo) return LESSON_SOURCES[moduleKey];
    // A level with no units (Korean Hangul) is one flat list.
    const units = lazyData?.units.length ? lazyData.units : undefined;
    return { levelPath: lazyInfo.levelPath, title: lazyInfo.label, lessons: lazyData?.lessons ?? [], units };
  }, [lazyInfo, moduleKey, lazyData]);
  // French, German and Portuguese lessons are opened with their levelPath (see LessonRunner).
  // Without a plan for this course, only the free opening is open
  // (lib/freeLessons.ts); the rest show a lock.
  const { lessonsCourses, levelCapped } = useAuth();
  // (A company pilot's level cap locks the levels beyond it the same way.)
  const hasPlan = planCovers(lessonsCourses, courseOfLevelPath(source.levelPath)) && !levelCapped(source.levelPath);
  const free = useMemo(
    () => (hasPlan ? null : freeSlugs(source.levelPath, source.lessons, lazyInfo ? lazyData?.units : undefined)),
    [hasPlan, source.levelPath, source.lessons, lazyInfo, lazyData?.units]
  );
  const openLesson = (slug: string) =>
    navigation.navigate("LessonRunner", lazyInfo ? { slug, levelPath: source.levelPath } : { slug });
  const [completed, setCompleted] = useState<Record<string, boolean>>({});
  const [pendingReview, setPendingReview] = useState<PendingReviewBatch | null>(null);
  // Units opened or closed by hand; the rest follow the default.
  const [toggled, setToggled] = useState<Record<string, boolean>>({});
  const [extrasOpen, setExtrasOpen] = useState<Record<string, boolean>>({});

  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      getCompletedMap(source.levelPath).then((map) => {
        if (!cancelled) setCompleted(map);
      });
      // Pulls in anything completed on the website (or another device)
      // and re-renders once the merge lands -- getCompletedMap above
      // already painted the local state immediately, so this just
      // reconciles shortly after rather than blocking the list.
      syncCompletedMapFromCloud(source.levelPath).then((map) => {
        if (!cancelled) setCompleted(map);
      });
      getPendingReviewBatch(source.levelPath).then((batch) => {
        if (!cancelled) setPendingReview(batch);
      });
      return () => {
        cancelled = true;
      };
    }, [source.levelPath])
  );

  // A downloaded level is titled with its plain-English name ("Advanced"),
  // like the website's level header.
  const isLazy = !!lazyInfo;
  useLayoutEffect(() => {
    if (isLazy) navigation.setOptions({ title: source.title });
  }, [navigation, source.title, isLazy]);

  // A learner who picked Latin America never sees vosotros: the lessons
  // about it are left out, and titles lose it (see vosotros.ts).
  const variety = useSpanishVariety();
  const latam = variety === "latam" && source.lessons.some((l) => isSpanishLessonLevel(l.level));
  const keepForLatam = (l: Lesson) => !VOSOTROS_ONLY_LESSONS.has(l.slug);
  const forLatam = (l: Lesson) => (touchesVosotros(l.title) ? { ...l, title: scrubTitle(l.title) } : l);
  const lessons = useMemo(
    () => (latam ? source.lessons.filter(keepForLatam).map(forLatam) : source.lessons),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [source.lessons, latam]
  );
  const units: ModuleUnit[] | null = useMemo(() => {
    const all = source.units ?? null;
    if (!latam || !all) return all;
    return all
      .map((u) => ({
        ...u,
        label: scrubTitle(u.label),
        description: scrubVosotros(u.description),
        required: u.required.filter(keepForLatam).map(forLatam),
        optional: u.optional.filter(keepForLatam).map(forLatam),
      }))
      .filter((u) => u.required.length + u.optional.length > 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [source.units, latam]);
  const titles = useMemo(() => new Map(lessons.map((l) => [l.slug, displayTitle(l, lessons)])), [lessons]);

  // Counts the required path only -- optional Extra Practice lessons (see
  // sequencing.ts) are extra. The level cards count the same set.
  const required = useMemo(() => requiredLessons(lessons), [lessons]);
  const completedCount = required.filter((l) => completed[l.slug]).length;
  const next = firstIncompleteRequired(lessons, completed);
  const currentUnit = next && units ? units.find((u) => u.required.some((l) => l.slug === next.slug)) : undefined;

  const sections: Section[] = useMemo(() => {
    if (!units) {
      return [{ key: "all", title: source.title, data: lessons.map((lesson) => ({ kind: "lesson" as const, lesson })) }];
    }
    return units.map((unit) => {
      const open = toggled[unit.id] ?? unit.id === currentUnit?.id;
      const data: Row[] = [];
      if (open) {
        if (unit.testOut && unit.required.some((l) => !completed[l.slug])) data.push({ kind: "testout", unit });
        for (const lesson of unit.required) data.push({ kind: "lesson", lesson });
        if (unit.optional.length > 0) {
          const extras = !!extrasOpen[unit.id];
          data.push({ kind: "extras", unit, count: unit.optional.length, open: extras });
          if (extras) for (const lesson of unit.optional) data.push({ kind: "lesson", lesson });
        }
      }
      return { key: unit.id, unit, title: unit.label, data };
    });
  }, [units, lessons, source.title, toggled, extrasOpen, currentUnit?.id, completed]);

  const header = (
    <View>
      <Text style={styles.header}>
        {completedCount} of {required.length} required lessons completed
        {units ? ` · ${units.length} units` : ""}
      </Text>
      {source.canDo && <ConceptCanDoCard statements={source.canDo} lessons={lessons} completed={completed} />}
      {next && units && (
        <Pressable accessibilityLabel={`${completedCount === 0 ? "Start" : "Continue"}${currentUnit ? ` · ${currentUnit.label}` : ""}, Lesson ${next.number}: ${titles.get(next.slug)}`} accessibilityRole="button" style={styles.continueCard} onPress={() => openLesson(next.slug)}>
          <Text style={styles.continueKicker}>
            {completedCount === 0 ? "Start" : "Continue"}
            {currentUnit ? ` · ${currentUnit.label}` : ""}
          </Text>
          <Text style={styles.continueTitle}>
            Lesson {next.number}: {titles.get(next.slug)} →
          </Text>
        </Pressable>
      )}
      {!next && units && <Text style={styles.doneNote}>Every required lesson in this level is complete.</Text>}
      {pendingReview && (
        <Pressable accessibilityLabel="Time for a check-in, Review what's due, Quick drill of questions you missed or flagged, spaced out over days." accessibilityRole="button"
          style={styles.reviewCard}
          onPress={() =>
            navigation.navigate("ReviewDrill", {
              levelPath: source.levelPath,
              batch: pendingReview.batch,
              slugs: pendingReview.slugs,
            })
          }
        >
          <Text style={styles.reviewCardKicker}>Time for a check-in</Text>
          <Text style={styles.reviewCardTitle}>Review what's due</Text>
          <Text style={styles.reviewCardBody}>Quick drill of questions you missed or flagged, spaced out over days.</Text>
        </Pressable>
      )}
    </View>
  );

  if (spanish) return null;
  if (lazyInfo && lazyData?.levelPath !== lazyInfo.levelPath) {
    return <LevelDownload failed={loadFailed} onRetry={() => setRetry((n) => n + 1)} />;
  }

  return (
    <View style={styles.container}>
      <SectionList
        sections={sections}
        keyExtractor={(row, i) => (row.kind === "lesson" ? row.lesson.slug : `${row.kind}-${row.unit.id}-${i}`)}
        contentContainerStyle={styles.list}
        stickySectionHeadersEnabled={false}
        ListHeaderComponent={header}
        renderSectionHeader={({ section }) => {
          const unit = section.unit;
          if (!unit) {
            const done = section.data.filter((r) => r.kind === "lesson" && completed[r.lesson.slug]).length;
            const minutes = lessons.reduce((sum, l) => sum + parseDurationMinutes(l.duration), 0);
            return (
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>{section.title}</Text>
                <Text style={styles.sectionMeta}>
                  {done}/{section.data.length} · {formatMinutes(minutes)}
                </Text>
              </View>
            );
          }
          const done = unit.required.filter((l) => completed[l.slug]).length;
          const total = unit.required.length;
          const open = section.data.length > 0;
          return (
            <Pressable accessibilityLabel={`${unit.label}, ${done} of ${total} done, ${open ? "open" : "closed"}, ${unit.description}`}
              style={[styles.unitCard, open && styles.unitCardOpen]}
              onPress={() => setToggled((t) => ({ ...t, [unit.id]: !open }))}
              accessibilityRole="button"
              accessibilityState={{ expanded: open }}
            >
              <View style={styles.unitTop}>
                <Text style={styles.unitTitle}>{unit.label}</Text>
                <Text style={[styles.unitMeta, done === total && styles.unitMetaDone]}>
                  {done}/{total} {open ? "▾" : "▸"}
                </Text>
              </View>
              <Text style={styles.unitDescription}>{unit.description}</Text>
              <View style={styles.progressTrack}>
                <View
                  style={[
                    styles.progressFill,
                    done === total && styles.progressFillDone,
                    { width: `${total ? (done / total) * 100 : 0}%` },
                  ]}
                />
              </View>
            </Pressable>
          );
        }}
        renderItem={({ item }) => {
          if (item.kind === "testout") {
            // Testing out of a unit is part of the plan.
            if (!hasPlan) return null;
            return (
              <View style={styles.testOutRow}>
                <Text style={styles.testOutText}>Already know this? Test out to skip the unit.</Text>
                <Pressable accessibilityLabel="Test out" accessibilityRole="button"
                  style={styles.testOutBtn}
                  onPress={() => navigation.navigate("UnitTest", { levelPath: source.levelPath, unitId: item.unit.id })}
                >
                  <Text style={styles.testOutBtnText}>Test out</Text>
                </Pressable>
              </View>
            );
          }
          if (item.kind === "extras") {
            const doneExtras = item.unit.optional.filter((l) => completed[l.slug]).length;
            return (
              <Pressable accessibilityLabel={`${item.open ? "Hide" : "Show"} extra practice (optional) · ${item.count} lessons${doneExtras > 0 ? ` · ${doneExtras} done` : ""}`} accessibilityRole="button"
                style={styles.extrasRow}
                onPress={() => setExtrasOpen((e) => ({ ...e, [item.unit.id]: !item.open }))}
              >
                <Text style={styles.extrasText}>
                  {item.open ? "▾" : "▸"} Extra practice (optional) · {item.count} lessons
                  {doneExtras > 0 ? ` · ${doneExtras} done` : ""}
                </Text>
              </Pressable>
            );
          }
          const lesson = item.lesson;
          const done = !!completed[lesson.slug];
          const locked = !!free && !free.has(lesson.slug);
          return (
            <Pressable accessibilityLabel={`${done ? "✓" : lesson.number}, ${titles.get(lesson.slug)}, ${free && !locked ? "Free · " : ""}${lesson.optional ? "Optional · " : ""}${lesson.unitReview ? "Unit review · " : ""}${lesson.summary}, ${locked ? "🔒" : lesson.duration}`} accessibilityRole="button"
              style={[styles.row, units && styles.rowInUnit]}
              onPress={() => openLesson(lesson.slug)}
            >
              <View style={[styles.badge, done && styles.badgeDone]}>
                <Text style={[styles.badgeText, done && styles.badgeTextDone]}>{done ? "✓" : lesson.number}</Text>
              </View>
              <View style={styles.rowBody}>
                <Text style={styles.rowTitle}>{titles.get(lesson.slug)}</Text>
                <Text style={styles.rowSummary} numberOfLines={2}>
                  {free && !locked ? "Free · " : ""}
                  {lesson.optional ? "Optional · " : ""}
                  {lesson.unitReview ? "Unit review · " : ""}
                  {lesson.summary}
                </Text>
              </View>
              <Text style={styles.duration}>{locked ? "🔒" : lesson.duration}</Text>
            </Pressable>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  loading: { alignItems: "center", justifyContent: "center" },
  header: { paddingTop: 16, paddingBottom: 4, fontSize: 12, fontWeight: "700", color: colors.inkMuted, textTransform: "uppercase", letterSpacing: 1.2 },
  list: { paddingHorizontal: 16, paddingBottom: 24 },
  continueCard: { marginTop: 12, backgroundColor: colors.foreground, borderRadius: 20, padding: 18, ...cardShadow },
  continueKicker: { fontSize: 11, fontWeight: "700", letterSpacing: 1, textTransform: "uppercase", color: colors.saffronSoft },
  continueTitle: { fontFamily: fonts.display, fontSize: 19, lineHeight: 25, color: "#fff", marginTop: 6 },
  doneNote: { marginTop: 10, fontSize: 14, color: "#15803d", fontWeight: "600" },
  reviewCard: { marginTop: 12, backgroundColor: colors.sea, borderRadius: 20, padding: 18, ...cardShadow },
  reviewCardKicker: { fontSize: 11, fontWeight: "700", letterSpacing: 1, textTransform: "uppercase", color: colors.seaSoft },
  reviewCardTitle: { fontFamily: fonts.display, fontSize: 19, color: "#fff", marginTop: 6 },
  reviewCardBody: { fontSize: 13.5, color: "#ffffffd9", marginTop: 4 },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: 10,
    paddingTop: 20,
    paddingBottom: 8,
  },
  sectionTitle: { flexShrink: 1, fontFamily: fonts.display, fontSize: 19, color: colors.ink },
  sectionMeta: { fontSize: 12, fontWeight: "600", color: colors.inkMuted },
  unitCard: { ...card, marginTop: 12, padding: 16 },
  unitCardOpen: { marginBottom: 8, borderColor: "#E9A23B99" },
  unitTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", gap: 10 },
  unitTitle: { flex: 1, fontFamily: fonts.display, fontSize: 18, color: colors.ink },
  unitMeta: { fontSize: 13, color: colors.inkMuted, fontWeight: "600" },
  unitMetaDone: { color: "#15803d" },
  unitDescription: { fontSize: 13.5, color: colors.inkSoft, marginTop: 4, lineHeight: 19 },
  progressTrack: { height: 6, borderRadius: 3, backgroundColor: colors.saffronSoft, marginTop: 12, overflow: "hidden" },
  progressFill: { height: 6, borderRadius: 3, backgroundColor: colors.saffron },
  progressFillDone: { backgroundColor: "#16a34a" },
  testOutRow: { flexDirection: "row", alignItems: "center", gap: 10, backgroundColor: colors.saffronSoft, borderRadius: 14, padding: 12, marginBottom: 10, marginLeft: 8 },
  testOutText: { flex: 1, fontSize: 13, color: colors.inkSoft },
  testOutBtn: { backgroundColor: colors.foreground, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 7 },
  testOutBtnText: { color: "#fff", fontWeight: "700", fontSize: 13 },
  extrasRow: { paddingVertical: 10, marginLeft: 8, marginBottom: 4 },
  extrasText: { fontSize: 14, color: colors.sea, fontWeight: "700" },
  row: { ...card, flexDirection: "row", gap: 12, borderRadius: 16, padding: 14, alignItems: "center", marginBottom: 10 },
  rowInUnit: { marginLeft: 8 },
  badge: { width: 34, height: 34, borderRadius: 11, backgroundColor: colors.saffronSoft, alignItems: "center", justifyContent: "center" },
  badgeDone: { backgroundColor: colors.foreground },
  badgeText: { fontWeight: "700", color: "#B4741A", fontSize: 13 },
  badgeTextDone: { color: "#fff" },
  rowBody: { flex: 1 },
  rowTitle: { fontSize: 15.5, fontWeight: "600", color: colors.ink },
  rowSummary: { fontSize: 13, color: colors.inkSoft, marginTop: 2 },
  duration: { fontSize: 12, color: colors.inkMuted, alignSelf: "flex-start", marginTop: 2 },
});
