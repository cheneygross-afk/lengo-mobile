// Home of the new Spanish course (6 levels x 7 units), as on the website
// (lengo: src/components/lessons/NewCourseHome.tsx): an "Up next" card, the
// six levels, a level's units as tiles with a big Spanish phrase, and a
// unit opened as a path of its steps (lesson parts, unit check, Read and
// write). The course itself comes from the website (lessons/newCourse.ts),
// so it's always the website's course. Progress is the same per-level
// completion maps the website and the current course use.
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { AppStackParamList } from "@/navigation/types";
import { card, cardShadow, colors, fonts, levelColor } from "@/ui/theme";
import ProgressBar from "@/ui/ProgressBar";
import { getCompletedMap, syncCompletedMapFromCloud } from "@/lib/lessons/completion";
import { planCovers, useAuth } from "@/lib/auth/AuthContext";
import {
  carryOver,
  firstStepToDo,
  keptCourse,
  loadNewCourse,
  prefetchUnits,
  stepsOf,
  tracksOf,
  type Maps,
  type NewCourse,
  type NewStep,
  type NewUnit,
} from "@/lib/lessons/newCourse";
import { downloadUnit, offlineState, readOfflineUnits, removeUnitDownload, type OfflineUnits } from "@/lib/lessons/offlineUnits";

type Props = NativeStackScreenProps<AppStackParamList, "NewCourse">;

function timeLabel(min: number): string {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = Math.round((min % 60) / 5) * 5;
  return m ? `${h} h ${m} min` : `${h} h`;
}

const PART_RE = /\s*\((\d+) of (\d+)\)\s*$/;

export default function NewCourseScreen({ navigation, route }: Props) {
  const [course, setCourse] = useState<NewCourse | null | undefined>(undefined);
  const [maps, setMaps] = useState<Maps>({});
  const [level, setLevel] = useState<string | null>(route.params?.level ?? null);
  const [openUnit, setOpenUnit] = useState<string | null>(null);
  const { lessonsCourses, levelCapped } = useAuth();
  const hasPlan = planCovers(lessonsCourses, "es");
  const [retry, setRetry] = useState(0);

  // "Download for offline" (lessons/offlineUnits.ts): which units are on
  // the phone, and the one downloading now with its progress.
  const [offline, setOffline] = useState<OfflineUnits>({});
  const [busy, setBusy] = useState<{ unit: string; done: number; total: number } | null>(null);
  const [offlineError, setOfflineError] = useState<string | null>(null);
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    void readOfflineUnits().then((all) => alive.current && setOffline(all));
    return () => {
      alive.current = false;
    };
  }, []);
  async function download(u: NewUnit) {
    if (!course || busy) return;
    const key = `${u.level}/${u.unit}`;
    setOfflineError(null);
    setBusy({ unit: key, done: 0, total: 0 });
    try {
      await downloadUnit(
        course,
        u,
        (done, total) => alive.current && setBusy({ unit: key, done, total }),
        () => !alive.current
      );
    } catch {
      if (alive.current) setOfflineError(key);
    }
    if (!alive.current) return;
    setOffline(await readOfflineUnits());
    setBusy(null);
  }
  async function removeDownload(u: NewUnit) {
    if (!course || busy) return;
    setOfflineError(null);
    await removeUnitDownload(course, u);
    if (alive.current) setOffline(await readOfflineUnits());
  }

  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      void (async () => {
        // The kept copy first, so the screen opens at once; then the website's.
        if (retry && !cancelled) setCourse((c) => c ?? undefined);
        const kept = await keptCourse();
        if (kept && !cancelled) setCourse((c) => c ?? kept);
        const c = (await loadNewCourse()) ?? kept;
        if (cancelled) return;
        setCourse(c);
        if (!c) return;
        const tracks = tracksOf(c);
        const read = async (get: (t: string) => Promise<Record<string, boolean>>) =>
          Object.fromEntries(await Promise.all(tracks.map(async (t) => [t, await get(t)] as const))) as Maps;
        const local = await read(getCompletedMap);
        if (!cancelled) setMaps(local);
        // Carried over once the account's completions are in (a new phone has none of its own).
        const synced = await read(syncCompletedMapFromCloud).then((m) => carryOver(c, m), () => local);
        if (!cancelled) setMaps(synced);
      })();
      return () => {
        cancelled = true;
      };
    }, [retry])
  );

  const done = useCallback((s: NewStep) => !!maps[s.track]?.[s.slug], [maps]);
  const next = useMemo(() => (course ? firstStepToDo(course, done) : undefined), [course, done]);
  const nextUnit = course && next ? course.units.find((u) => `${u.level}/${u.unit}` === next.unit) : undefined;
  const shownLevel = level ?? nextUnit?.level ?? course?.levels[0]?.levelPath ?? "a1";

  // The unit the learner is on, and the next one, download in the background.
  const nextKey = next?.key;
  useFocusEffect(
    useCallback(() => {
      if (!course || !nextUnit) return;
      const i = course.units.indexOf(nextUnit);
      prefetchUnits(course, course.units.slice(i, i + 2));
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [course, nextKey])
  );

  if (course === undefined) {
    return (
      <View style={s.center}>
        <ActivityIndicator color={colors.foreground} />
      </View>
    );
  }
  if (course === null) {
    return (
      <View style={s.center}>
        <Text style={s.offline}>Can&apos;t reach your lessons. Check your connection and try again.</Text>
        <Pressable accessibilityRole="button" style={({ pressed }) => [s.retry, pressed && s.pressed]} onPress={() => setRetry((n) => n + 1)}>
          <Text style={s.retryText}>Try again</Text>
        </Pressable>
      </View>
    );
  }

  const open = (st: NewStep) => navigation.navigate("LessonRunner", { slug: st.slug, levelPath: st.track, newStep: st.key });
  const levelUnits = course.units.filter((u) => u.level === shownLevel);
  const levelIndex = course.levels.findIndex((l) => l.levelPath === shownLevel);
  const accent = levelColor(levelIndex);

  return (
    <ScrollView style={s.container} contentContainerStyle={s.content}>
      {next ? (
        <Pressable accessibilityRole="button" style={({ pressed }) => [s.next, pressed && s.pressed]} onPress={() => open(next)}>
          <Text style={s.nextKicker}>
            Up next · {course.levels.find((l) => l.levelPath === nextUnit?.level)?.label} · {nextUnit?.spanishScreens ? "Unidad" : "Unit"} {nextUnit?.unit}
          </Text>
          <Text style={s.nextTitle}>{next.title} →</Text>
          <Text style={s.nextMeta}>{timeLabel(next.minutes)}</Text>
        </Pressable>
      ) : (
        <Text style={s.allDone}>Every lesson is done. ¡Felicidades!</Text>
      )}

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.levels}>
        {course.levels.map((l, i) => {
          const steps = course.units.filter((u) => u.level === l.levelPath).flatMap(stepsOf);
          const n = steps.filter(done).length;
          const on = l.levelPath === shownLevel;
          return (
            <Pressable accessibilityRole="button"
              key={l.levelPath}
              onPress={() => {
                setLevel(l.levelPath);
                setOpenUnit(null);
              }}
              style={[s.levelPill, { borderColor: levelColor(i) }, on && { backgroundColor: levelColor(i) }]}
              accessibilityState={{ selected: on }}
            >
              <Text style={[s.levelName, on && s.levelNameOn]}>{l.label}</Text>
              <Text style={[s.levelMeta, on && s.levelNameOn]}>{steps.length ? Math.round((100 * n) / steps.length) : 0}%</Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={s.units}>
        {levelUnits.map((u, i) => (
          <UnitTile
            key={`${u.level}/${u.unit}`}
            u={u}
            accent={accent}
            // Tiles step in and out a little, so the page doesn't read as a stiff grid.
            offset={[0, 18, 6, 24, 10, 0, 16][i % 7]}
            open={openUnit === `${u.level}/${u.unit}`}
            onToggle={() => setOpenUnit((o) => (o === `${u.level}/${u.unit}` ? null : `${u.level}/${u.unit}`))}
            done={done}
            nextKey={next?.key}
            locked={(st) => (!hasPlan || levelCapped(st.track)) && !st.free}
            onOpen={open}
            offline={{
              state: offlineState(offline, course, u),
              info: offline[`${course.course}/${u.file}`],
              progress: busy?.unit === `${u.level}/${u.unit}` ? busy : null,
              waiting: !!busy && busy.unit !== `${u.level}/${u.unit}`,
              failed: offlineError === `${u.level}/${u.unit}`,
              // Only lessons the learner can open are worth downloading.
              allowed: stepsOf(u).some((st) => st.free || (hasPlan && !levelCapped(st.track))),
              onDownload: () => void download(u),
              onRemove: () => void removeDownload(u),
            }}
          />
        ))}
      </View>

      {/* The slang and culture module sits beside the course, as on the website. */}
      <Pressable
        accessibilityRole="button"
        style={({ pressed }) => [s.extra, pressed && s.pressed]}
        onPress={() => navigation.navigate("LessonList", { moduleKey: "cosas-coloquiales" })}
      >
        <Text style={s.extraTitle}>Cosas Coloquiales →</Text>
        <Text style={s.extraMeta}>Slang, sayings and culture, outside the main course</Text>
      </Pressable>
    </ScrollView>
  );
}

function UnitTile({
  u,
  accent,
  offset,
  open,
  onToggle,
  done,
  nextKey,
  locked,
  onOpen,
  offline,
}: {
  u: NewUnit;
  accent: string;
  offset: number;
  open: boolean;
  onToggle: () => void;
  done: (s: NewStep) => boolean;
  nextKey?: string;
  locked: (s: NewStep) => boolean;
  onOpen: (s: NewStep) => void;
  offline: {
    state: "downloaded" | "update" | null;
    info?: { clips: number; saved: number };
    progress: { done: number; total: number } | null;
    waiting: boolean;
    failed: boolean;
    allowed: boolean;
    onDownload: () => void;
    onRemove: () => void;
  };
}) {
  const steps = stepsOf(u);
  const n = steps.filter(done).length;
  const minutes = steps.reduce((m, st) => m + st.minutes, 0);
  // A lesson's parts share one row ("… (1 of 4)", "… (2 of 4)").
  const groups: { title: string; steps: NewStep[] }[] = [];
  for (const st of steps) {
    const base = st.title.replace(PART_RE, "");
    const last = groups[groups.length - 1];
    if (last && st.kind === "lesson" && last.steps[0].kind === "lesson" && last.title === base) last.steps.push(st);
    else groups.push({ title: base, steps: [st] });
  }
  return (
    <View style={[s.unit, { marginLeft: offset, borderTopColor: accent }]}>
      <Pressable onPress={onToggle} accessibilityRole="button" accessibilityState={{ expanded: open }}>
        <Text style={s.unitNo}>{u.spanishScreens ? "Unidad" : "Unit"} {u.unit}</Text>
        <Text style={[s.unitWord, { color: accent }]}>{u.look.word}</Text>
        <Text style={s.unitTitle}>{u.look.title}</Text>
        <View style={s.unitBar}>
          <ProgressBar done={n} total={steps.length} color={accent} />
        </View>
        <Text style={s.unitMeta}>
          {n} of {steps.length} done · {timeLabel(minutes)}
        </Text>
      </Pressable>
      {open && (
        <View style={s.path}>
          <Text style={s.unitLong}>{u.title}</Text>
          {groups.map((g, gi) => (
            <View key={g.steps[0].key} style={s.row}>
              <Text style={s.rowNo}>{gi + 1}</Text>
              <View style={s.rowBody}>
                <Text style={s.rowTitle}>{g.title}</Text>
                <View style={s.chips}>
                  {g.steps.map((st, pi) => {
                    const isDone = done(st);
                    const isNext = st.key === nextKey;
                    const lock = locked(st);
                    const label =
                      st.kind === "lesson" ? (g.steps.length > 1 ? `Part ${pi + 1}` : "Start") : st.kind === "check" ? "Check" : "Read and write";
                    return (
                      <Pressable accessibilityRole="button"
                        key={st.key}
                        onPress={() => onOpen(st)}
                        style={[s.chip, isDone && s.chipDone, isNext && { borderColor: accent, backgroundColor: accent }]}
                        accessibilityLabel={`${g.title}, ${label}${isDone ? ", done" : ""}${lock ? ", needs a plan" : ""}`}
                      >
                        <Text style={[s.chipText, isDone && s.chipTextDone, isNext && s.chipTextNext]}>
                          {isDone ? "✓ " : lock ? "🔒 " : ""}
                          {label} · {st.minutes} min
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              </View>
            </View>
          ))}
          {offline.allowed && (
            <View style={s.offlineBox}>
              {offline.progress ? (
                <View accessible accessibilityRole="progressbar" accessibilityLabel="Downloading this unit" accessibilityValue={{ min: 0, max: Math.max(offline.progress.total, 1), now: offline.progress.done }}>
                  <Text style={s.offlineText}>
                    {offline.progress.total
                      ? `Downloading audio… ${offline.progress.done} of ${offline.progress.total}`
                      : "Downloading the lessons…"}
                  </Text>
                  <View style={s.offlineBar}>
                    <ProgressBar done={offline.progress.done} total={Math.max(offline.progress.total, 1)} color={accent} />
                  </View>
                  <Text style={s.offlineHint}>Keep this screen open until it finishes.</Text>
                </View>
              ) : offline.state === "downloaded" ? (
                <View style={s.offlineRow}>
                  <Text style={[s.offlineText, s.offlineDone]}>
                    ✓ Downloaded for offline
                    {offline.info && offline.info.saved < offline.info.clips ? ` (${offline.info.clips - offline.info.saved} sounds still need a connection)` : ""}
                  </Text>
                  <Pressable accessibilityRole="button" accessibilityLabel={`Remove the download of unit ${u.unit}`} hitSlop={8} onPress={offline.onRemove}>
                    <Text style={s.offlineLink}>Remove</Text>
                  </Pressable>
                </View>
              ) : (
                <>
                  <View style={s.offlineRow}>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`${offline.state === "update" ? "Update the download of" : "Download"} unit ${u.unit} for offline`}
                      accessibilityState={{ disabled: offline.waiting }}
                      disabled={offline.waiting}
                      onPress={offline.onDownload}
                      style={[s.offlineBtn, offline.waiting && s.offlineBtnOff]}
                    >
                      <Text style={s.offlineBtnText}>{offline.state === "update" ? "↓ Update download" : "↓ Download for offline"}</Text>
                    </Pressable>
                    {offline.state === "update" && (
                      <Pressable accessibilityRole="button" accessibilityLabel={`Remove the download of unit ${u.unit}`} hitSlop={8} onPress={offline.onRemove}>
                        <Text style={s.offlineLink}>Remove</Text>
                      </Pressable>
                    )}
                  </View>
                  <Text style={s.offlineHint}>
                    {offline.failed
                      ? "The download needs an internet connection. Connect and try again."
                      : offline.state === "update"
                        ? "This unit has changed since you downloaded it."
                        : "Saves this unit's lessons and audio on your phone."}
                  </Text>
                </>
              )}
            </View>
          )}
        </View>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, paddingBottom: 48 },
  center: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24, backgroundColor: colors.background },
  offline: { fontSize: 15, color: colors.inkSoft, textAlign: "center", lineHeight: 21 },
  retry: { marginTop: 16, paddingVertical: 12, paddingHorizontal: 24, borderRadius: 999, backgroundColor: colors.foreground, minHeight: 44, justifyContent: "center" },
  extra: { marginTop: 28, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.card },
  extraTitle: { fontSize: 16, fontWeight: "700", color: colors.ink },
  extraMeta: { fontSize: 13, color: colors.inkSoft, marginTop: 4 },
  retryText: { color: "#fff", fontSize: 15, fontWeight: "700" },
  pressed: { opacity: 0.85 },
  next: { backgroundColor: colors.foreground, borderRadius: 22, padding: 20, marginBottom: 18, ...cardShadow },
  nextKicker: { fontSize: 11, fontWeight: "700", letterSpacing: 1, textTransform: "uppercase", color: colors.saffronSoft },
  nextTitle: { fontFamily: fonts.display, fontSize: 21, lineHeight: 27, color: "#fff", marginTop: 8 },
  nextMeta: { fontSize: 13, color: "#ffffffb3", marginTop: 6 },
  allDone: { fontSize: 15, color: colors.success, fontWeight: "600", marginBottom: 18 },
  levels: { gap: 8, paddingBottom: 14 },
  levelPill: { borderWidth: 2, borderRadius: 999, paddingVertical: 8, paddingHorizontal: 14, alignItems: "center", backgroundColor: colors.card },
  levelName: { fontSize: 14, fontWeight: "700", color: colors.ink },
  levelNameOn: { color: "#fff" },
  levelMeta: { fontSize: 11, color: colors.inkMuted },
  units: { gap: 14 },
  unit: { ...card, padding: 18, borderTopWidth: 5, marginRight: 0 },
  unitNo: { fontSize: 11, fontWeight: "700", letterSpacing: 1, textTransform: "uppercase", color: colors.inkMuted },
  unitWord: { fontFamily: fonts.displayBold, fontSize: 30, lineHeight: 36, marginTop: 4 },
  unitTitle: { fontSize: 15, fontWeight: "600", color: colors.ink, marginTop: 2 },
  unitBar: { marginTop: 12 },
  unitMeta: { fontSize: 12, color: colors.inkMuted, marginTop: 6 },
  unitLong: { fontSize: 13, color: colors.inkSoft, lineHeight: 19, marginBottom: 10 },
  path: { marginTop: 14, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 12, gap: 12 },
  row: { flexDirection: "row", gap: 10 },
  rowNo: { width: 24, height: 24, borderRadius: 12, backgroundColor: colors.saffronSoft, textAlign: "center", lineHeight: 24, fontSize: 12, fontWeight: "700", color: colors.ink, overflow: "hidden" },
  rowBody: { flex: 1 },
  rowTitle: { fontSize: 15, color: colors.ink, fontWeight: "600", lineHeight: 20 },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 6 },
  chip: { borderWidth: 1, borderColor: colors.border, borderRadius: 999, paddingVertical: 6, paddingHorizontal: 12, backgroundColor: colors.card },
  chipDone: { backgroundColor: "#16A34A1A", borderColor: "#16A34A55" },
  chipText: { fontSize: 13, color: colors.ink },
  chipTextDone: { color: "#15803d" },
  chipTextNext: { color: "#fff", fontWeight: "700" },
  offlineBox: { borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 12, gap: 6 },
  offlineRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" },
  offlineBtn: { borderWidth: 1, borderColor: colors.border, borderRadius: 999, paddingVertical: 8, paddingHorizontal: 14, backgroundColor: colors.card },
  offlineBtnOff: { opacity: 0.5 },
  offlineBtnText: { fontSize: 13, fontWeight: "700", color: colors.ink },
  offlineText: { fontSize: 13, color: colors.ink, flexShrink: 1 },
  offlineDone: { color: "#15803d", fontWeight: "600" },
  offlineLink: { fontSize: 13, color: colors.inkSoft, textDecorationLine: "underline" },
  offlineBar: { marginTop: 8 },
  offlineHint: { fontSize: 12, color: colors.inkMuted, lineHeight: 17 },
});
