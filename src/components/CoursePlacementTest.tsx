// The placement test shared by the French, German, Portuguese, Italian
// and Korean courses (app review 2026-12-10: these were five copies of one
// screen, and a copy had picked up the wrong course's level tag). Each
// course's screen passes its kit: the course's test from
// src/lib/<xx>-placementTest.ts (synced from the website) plus its words.
//
// Mobile port of the website's placement test runners: the same two-stage
// adaptive test and scoring, one question at a time with progress saved
// after every answer, then a results screen that recommends a level and
// links every missed question to its lesson. Like the website's, it doesn't
// set the learner's plan (that's the Spanish course's); "Start at" opens the
// recommended level.
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { View, Text, Pressable, StyleSheet, ScrollView } from "react-native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { AppStackParamList } from "@/navigation/types";
import type { Exercise } from "@/lib/lessons/types";
import ExerciseBlock from "@/components/ExerciseBlock";
import TapText from "@/components/TapText";
import type { SpeechLang } from "@/lib/speech";
import { readJSON, writeJSON } from "@/lib/storage/asyncStore";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type PlacementNav = Pick<NativeStackNavigationProp<AppStackParamList>, "navigate" | "goBack">;

type Answers = Record<string, boolean>;

export type PlacementQuestion<L extends string> = Exercise & { id: string; level: L; relatedLessonSlug: string };

type LevelResult<L extends string> = { level: L; correct: number; total: number; status: string; passed: boolean };

type Score<L extends string> = {
  results: LevelResult<L>[];
  band: [L, L];
  recommendedLevel: L;
  masteredEverything: boolean;
  correct: number;
  total: number;
};

export type PlacementKit<L extends string, Q extends PlacementQuestion<L>> = {
  /** "French placement test". */
  title: string;
  lang: SpeechLang;
  /** The lessons' level tag prefix ("FR" -> "FR-A1"). */
  levelTag: string;
  /** The course's levelPath prefix ("fr" -> "fr/a1"). */
  pathPrefix: string;
  /** The course's level key per test level ("A1" -> "a1"). */
  levelKey: Record<L, string>;
  levelName: Record<L, string>;
  /** How a level is shown in the results (default: its name). */
  levelLabel?: (level: L) => string;
  /** The level's lesson list. */
  openLevel: (nav: PlacementNav, level: L) => void;
  /** "See all levels". */
  openAllLevels: (nav: PlacementNav) => void;
  /** "Start at": the level's lesson list unless the course says otherwise. */
  startAt?: (nav: PlacementNav, level: L) => void;
  /** A second button under "Start at" (Korean: the level's lesson list). */
  alsoAt?: (level: L) => { label: string; go: (nav: PlacementNav) => void } | null;
  /** The text under the recommended level. */
  recommendText: (score: Score<L>) => string;
  /** The line under "Breakdown by level". */
  routerNote: (score: Score<L>, routerCount: number) => string;
  skip: { text: string; button: string; go: (nav: PlacementNav) => void };
  /** The paragraph under the title, before the test starts. */
  intro: (total: number, routerCount: number) => ReactNode;
  /** Slugs of lessons that exist (Italian, still being written): a missed
   * question whose lesson isn't there links to its level instead. */
  loadLessonSlugs?: () => Promise<Set<string>>;
  // The course's test (src/lib/<xx>-placementTest.ts).
  progressKey: string;
  total: number;
  routerQuestions: readonly unknown[];
  next: (answers: Answers) => { question: Q; index: number; stage: 1 | 2 } | null;
  normalize: (raw: unknown) => Answers | null;
  score: (answers: Answers) => Score<L>;
  missed: (answers: Answers) => Q[];
  questionText: (q: Q) => string;
};

function statusText(r: LevelResult<string>): string {
  if (r.status === "gaps") return `${r.correct}/${r.total} · gaps`;
  return r.passed ? `${r.correct}/${r.total} ✓` : `${r.correct}/${r.total}`;
}

export default function CoursePlacementTest<L extends string, Q extends PlacementQuestion<L>>({
  kit,
  navigation,
}: {
  kit: PlacementKit<L, Q>;
  navigation: PlacementNav;
}) {
  const label = kit.levelLabel ?? ((l: L) => kit.levelName[l]);
  const [answers, setAnswers] = useState<Answers>({});
  const [saved, setSaved] = useState<Answers | null>(null);
  const [started, setStarted] = useState(false);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [lessonSlugs, setLessonSlugs] = useState<Set<string> | null>(null);
  const scrollRef = useRef<ScrollView>(null);

  // Same key and shape as the website's runner (version 1).
  function saveProgress(a: Answers | null) {
    if (a) void writeJSON(kit.progressKey, { version: 1, answers: a, updatedAt: Date.now() });
    else void AsyncStorage.removeItem(kit.progressKey).catch(() => {});
  }

  useEffect(() => {
    let live = true;
    void readJSON<unknown>(kit.progressKey, null).then((raw) => {
      if (live) setSaved(kit.normalize(raw));
    });
    kit.loadLessonSlugs?.()
      .then((slugs) => live && setLessonSlugs(slugs))
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [kit]);

  const current = useMemo(() => {
    const withoutPending = pendingId ? Object.fromEntries(Object.entries(answers).filter(([id]) => id !== pendingId)) : answers;
    return kit.next(withoutPending);
  }, [answers, pendingId, kit]);

  function scrollTop() {
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }

  function begin(from: Answers) {
    setAnswers(from);
    setPendingId(null);
    setStarted(true);
    setAttempt((n) => n + 1);
    scrollTop();
  }

  function answer(id: string, correct: boolean) {
    const next = { ...answers, [id]: correct };
    setAnswers(next);
    setPendingId(id);
    saveProgress(next);
    return next;
  }

  function finish() {
    saveProgress(null);
    setSaved(null);
    setPendingId(null);
    setShowResults(true);
    scrollTop();
  }

  function goNext() {
    setPendingId(null);
    if (!kit.next(answers)) finish();
    else scrollTop();
  }

  function retake() {
    saveProgress(null);
    setSaved(null);
    setAnswers({});
    setPendingId(null);
    setShowResults(false);
    setStarted(false);
    scrollTop();
  }

  if (showResults) {
    const result = kit.score(answers);
    const missed = kit.missed(answers);
    const also = kit.alsoAt?.(result.recommendedLevel) ?? null;
    return (
      <ScrollView ref={scrollRef} style={s.screen} contentContainerStyle={s.content}>
        <Text style={s.title}>Your results</Text>
        <Text style={s.body}>
          {result.correct} of {result.total} correct.
        </Text>

        <View style={s.card}>
          <Text style={s.cardKicker}>We recommend starting at</Text>
          <Text style={s.cardLevel}>{label(result.recommendedLevel)}</Text>
          <Text style={s.cardBody}>{kit.recommendText(result)}</Text>
          <Pressable accessibilityLabel={`Start at ${kit.levelName[result.recommendedLevel]}`}
            accessibilityRole="button"
            style={s.bigBtn}
            onPress={() => (kit.startAt ?? kit.openLevel)(navigation, result.recommendedLevel)}
          >
            <Text style={s.bigBtnText}>Start at {kit.levelName[result.recommendedLevel]}</Text>
          </Pressable>
          {also && (
            <Pressable accessibilityLabel={`${also.label}`} accessibilityRole="button" style={s.secondaryBtn} onPress={() => also.go(navigation)}>
              <Text style={s.secondaryBtnText}>{also.label}</Text>
            </Pressable>
          )}
          <Pressable accessibilityLabel="See all levels" accessibilityRole="button" style={s.secondaryBtn} onPress={() => kit.openAllLevels(navigation)}>
            <Text style={s.secondaryBtnText}>See all levels</Text>
          </Pressable>
        </View>

        <Text style={s.sectionHeader}>Breakdown by level</Text>
        {result.results.map((r) => (
          <View key={r.level} style={s.row}>
            <Text style={s.rowTitle}>{label(r.level)}</Text>
            <Text style={[s.rowScore, r.passed && s.rowScorePassed]}>{statusText(r)}</Text>
          </View>
        ))}
        <Text style={s.progress}>{kit.routerNote(result, kit.routerQuestions.length)}</Text>

        {missed.length > 0 && (
          <>
            <Text style={s.sectionHeader}>Lessons to revisit ({missed.length})</Text>
            <Text style={s.body}>Every question you missed, with the lesson that teaches it.</Text>
            {missed.map((question) => (
              <View key={question.id} style={s.missed}>
                <TapText text={kit.questionText(question)} lang={kit.lang} style={s.missedQuestion} />
                <Pressable accessibilityLabel={`${kit.levelName[question.level]} · Review`}
                  accessibilityRole="button"
                  onPress={() =>
                    kit.loadLessonSlugs && !lessonSlugs?.has(question.relatedLessonSlug)
                      ? kit.openLevel(navigation, question.level)
                      : navigation.navigate("LessonRunner", {
                          slug: question.relatedLessonSlug,
                          levelPath: `${kit.pathPrefix}/${kit.levelKey[question.level]}`,
                        })
                  }
                  hitSlop={6}
                >
                  <Text style={s.missedLink}>{kit.levelName[question.level]} · Review →</Text>
                </Pressable>
              </View>
            ))}
          </>
        )}

        <Pressable accessibilityLabel="← Retake the test" accessibilityRole="button" onPress={retake} hitSlop={8} style={{ marginTop: 18 }}>
          <Text style={s.retake}>← Retake the test</Text>
        </Pressable>
      </ScrollView>
    );
  }

  if (!started || !current) {
    const savedCount = saved ? Object.keys(saved).length : 0;
    return (
      <ScrollView ref={scrollRef} style={s.screen} contentContainerStyle={s.content}>
        <Text style={s.title}>{kit.title}</Text>
        {/* A true beginner would only be guessing. */}
        <View style={s.skipCard}>
          <Text style={s.skipText}>{kit.skip.text}</Text>
          <Pressable accessibilityLabel={`${kit.skip.button}`} style={s.skipBtn} accessibilityRole="button" onPress={() => kit.skip.go(navigation)}>
            <Text style={s.skipBtnText}>{kit.skip.button}</Text>
          </Pressable>
        </View>
        <Text style={s.body}>{kit.intro(kit.total, kit.routerQuestions.length)}</Text>
        <Text style={s.progress}>Your progress is saved as you go, so you can stop and come back later.</Text>
        {saved && savedCount > 0 ? (
          <>
            <Pressable accessibilityLabel={`Resume: question ${savedCount + 1} of ${kit.total}`} accessibilityRole="button" style={s.bigBtn} onPress={() => begin(saved)}>
              <Text style={s.bigBtnText}>
                Resume: question {savedCount + 1} of {kit.total}
              </Text>
            </Pressable>
            <Pressable accessibilityLabel="Start over"
              accessibilityRole="button"
              style={s.secondaryBtn}
              onPress={() => {
                saveProgress(null);
                setSaved(null);
                begin({});
              }}
            >
              <Text style={s.secondaryBtnText}>Start over</Text>
            </Pressable>
          </>
        ) : (
          <Pressable accessibilityLabel="Start the test" accessibilityRole="button" style={s.bigBtn} onPress={() => begin({})}>
            <Text style={s.bigBtnText}>Start the test</Text>
          </Pressable>
        )}
      </ScrollView>
    );
  }

  const { question, index, stage } = current;
  const answeredNow = pendingId === question.id;
  return (
    <ScrollView ref={scrollRef} style={s.screen} contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
      <View style={s.topRow}>
        <Text style={s.progressTop}>
          Question {index + 1} of {kit.total} · Part {stage} of 2
        </Text>
        <Pressable accessibilityLabel="Save and exit" onPress={() => navigation.goBack()} hitSlop={8} accessibilityRole="button">
          <Text style={s.exit}>Save and exit</Text>
        </Pressable>
      </View>
      <View style={s.bar}>
        <View style={[s.barFill, { width: `${(index / kit.total) * 100}%` }]} />
      </View>
      {stage === 2 && index === kit.routerQuestions.length && !answeredNow ? (
        <Text style={s.body}>Part 2: questions around your level.</Text>
      ) : null}

      <View style={s.question}>
        <ExerciseBlock
          key={`${attempt}-${question.id}`}
          exercise={question}
          index={index}
          lang={kit.lang}
          level={`${kit.levelTag}-${question.level}`}
          onChecked={(correct) => answer(question.id, correct)}
        />
      </View>

      {answeredNow ? (
        <Pressable accessibilityLabel={`${kit.next(answers) ? "Next question" : "See my results"}`} accessibilityRole="button" style={s.bigBtn} onPress={goNext}>
          <Text style={s.bigBtnText}>{kit.next(answers) ? "Next question" : "See my results"}</Text>
        </Pressable>
      ) : (
        <Pressable accessibilityLabel="I don't know -- skip"
          accessibilityRole="button"
          hitSlop={8}
          onPress={() => {
            const next = answer(question.id, false);
            setPendingId(null);
            if (!kit.next(next)) finish();
            else scrollTop();
          }}
        >
          <Text style={s.retake}>I don&apos;t know -- skip</Text>
        </Pressable>
      )}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#FAF7F2" },
  content: { padding: 20, paddingBottom: 48 },
  title: { fontSize: 24, fontWeight: "800", color: "#2A1513", marginBottom: 10 },
  body: { fontSize: 15, lineHeight: 22, color: "#2A1513cc", marginBottom: 10 },
  skipCard: {
    borderWidth: 1,
    borderColor: "#2A151318",
    borderRadius: 12,
    padding: 14,
    backgroundColor: "#fff",
    marginBottom: 14,
    gap: 10,
  },
  skipText: { fontSize: 14, color: "#2A1513cc" },
  skipBtn: { alignSelf: "flex-start", backgroundColor: "#2A1513", borderRadius: 10, paddingVertical: 10, paddingHorizontal: 14 },
  skipBtnText: { color: "#fff", fontSize: 14, fontWeight: "700" },
  progress: { fontSize: 13, color: "#2A1513aa", marginBottom: 16, marginTop: 4 },
  topRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 },
  progressTop: { fontSize: 13, color: "#2A1513aa" },
  exit: { fontSize: 13, color: "#8B0000", fontWeight: "700" },
  bar: { height: 8, borderRadius: 4, backgroundColor: "#2A15131a", overflow: "hidden", marginBottom: 18 },
  barFill: { height: 8, backgroundColor: "#8B0000" },
  question: { marginBottom: 22 },
  card: {
    borderWidth: 1,
    borderColor: "#2A151325",
    borderRadius: 14,
    padding: 18,
    backgroundColor: "#fff",
    marginVertical: 12,
  },
  cardKicker: { fontSize: 13, color: "#2A151399" },
  cardLevel: { fontSize: 22, fontWeight: "800", color: "#8B0000", marginVertical: 6 },
  cardBody: { fontSize: 14, lineHeight: 20, color: "#2A1513cc" },
  sectionHeader: {
    fontSize: 12,
    fontWeight: "800",
    color: "#2A151366",
    letterSpacing: 0.5,
    textTransform: "uppercase",
    marginTop: 18,
    marginBottom: 8,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#2A151312",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 14,
    backgroundColor: "#fff",
    marginBottom: 6,
  },
  rowTitle: { fontSize: 14, fontWeight: "600", color: "#2A1513" },
  rowScore: { fontSize: 14, color: "#2A151380" },
  rowScorePassed: { color: "#15803d" },
  missed: {
    borderWidth: 1,
    borderColor: "#2A151312",
    borderRadius: 10,
    padding: 12,
    backgroundColor: "#fff",
    marginBottom: 8,
    gap: 6,
  },
  missedQuestion: { fontSize: 14, color: "#2A1513cc", lineHeight: 20 },
  missedLink: { fontSize: 13, fontWeight: "700", color: "#8B0000" },
  bigBtn: { backgroundColor: "#8B0000", borderRadius: 999, paddingVertical: 15, alignItems: "center", marginTop: 16 },
  bigBtnText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  secondaryBtn: {
    borderWidth: 1.5,
    borderColor: "#8B0000",
    borderRadius: 999,
    paddingVertical: 13,
    alignItems: "center",
    marginTop: 10,
  },
  secondaryBtnText: { color: "#8B0000", fontWeight: "700", fontSize: 15 },
  retake: { fontSize: 14, color: "#2A151399", textDecorationLine: "underline" },
});

// ---- What most courses share ----

export type StandardLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export const STANDARD_LEVEL_KEY: Record<StandardLevel, string> = { A1: "a1", A2: "a2", B1: "b1", B2: "b2", C1: "c1", C2: "c2" };

export const STANDARD_LEVEL_NAME: Record<StandardLevel, string> = {
  A1: "Beginner",
  A2: "Elementary",
  B1: "Intermediate",
  B2: "Upper-intermediate",
  C1: "Advanced",
  C2: "Mastery",
};

export const GAPS_TEXT =
  "That's the first level where gaps started showing up. Each level builds on the one before it, so starting there is what closes those gaps.";

export function standardRouterNote<L extends string>(levelName: Record<L, string>) {
  return (score: { band: [L, L] }, routerCount: number) =>
    `The first ${routerCount} questions covered every level; the rest focused on ${levelName[score.band[0]]} and ${levelName[score.band[1]]}.`;
}

export const STANDARD_SKIP_TEXT = "Starting from zero? Skip the test.";
export const STANDARD_SKIP_BUTTON = "I'm a total beginner: start from the beginning →";
