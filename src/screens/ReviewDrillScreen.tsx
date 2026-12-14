import { useEffect, useMemo, useRef, useState } from "react";
import { View, Text, ScrollView, Pressable, StyleSheet, Animated } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { AppStackParamList } from "@/navigation/types";
import {
  getMissedQuestions,
  isMissedQuestionDue,
  recordMissedQuestionReviews,
  removeMissedQuestions,
  type MissedQuestion,
} from "@/lib/lessons/missedQuestions";
import { markReviewBatchDone } from "@/lib/lessons/reviewCadence";
import ExerciseBlock from "@/components/ExerciseBlock";
import AudioGate from "@/components/AudioGate";
import { exerciseSpeech } from "@/lib/lessonAudio";
import { useAudioPreload, useWarmSpeech } from "@/lib/useAudioPreload";
import { creditStudy } from "@/lib/studyDays";
import { QUESTION_MINUTES, STREAK_MIN_REVIEW_QUESTIONS } from "@/lib/studyCredit";
import { langForLevelPath } from "@/lib/speech";
import { getSpanishVariety, loadSpanishVariety } from "@/lib/spanishVariety";
import { touchesVosotros } from "@/lib/vosotros";
import { courseOfLevelPath } from "@/lib/courses";
import { recordAttempt } from "@/lib/attempts";
import { lessonConceptId } from "@/lib/curriculum/items";

type Props = NativeStackScreenProps<AppStackParamList, "ReviewDrill">;

// A student misses this question 3 times IN THIS REVIEW SESSION (not
// lifetime) and it's dropped for good, per "unless they miss a specific
// question 3 times, then just forget it."
const FORGET_AFTER_MISSES = 3;

type Phase = "loading" | "intro" | "drilling" | "complete";

// Screen reached from LessonList when reviewCadence.ts says a batch is
// due (every 4th completed lesson). Pulls every question the student
// got wrong, or flagged, across those 4 lessons, plus any older missed
// question that's due again (missedQuestions.ts), and drills them: a
// wrong answer sends the question to the back of the queue to try again,
// right up until either it's answered correctly (it moves one step along
// its spaced schedule and comes back in a few days) or it's been missed
// FORGET_AFTER_MISSES times in this session (it leaves the pool for
// good, without ever being gotten right -- "then just forget it").
export default function ReviewDrillScreen({ route, navigation }: Props) {
  const { levelPath, batch } = route.params;

  const [phase, setPhase] = useState<Phase>("loading");
  const [queue, setQueue] = useState<MissedQuestion[]>([]);
  const [missCounts, setMissCounts] = useState<Record<string, number>>({});
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [masteredCount, setMasteredCount] = useState(0);
  const [forgottenCount, setForgottenCount] = useState(0);
  const [feedback, setFeedback] = useState<{ correct: boolean; explanation: string; forgotten: boolean } | null>(null);
  const correctIdsRef = useRef<Set<string>>(new Set());
  const forgottenIdsRef = useRef<Set<string>>(new Set());
  const answeredRef = useRef(0);

  const sheetAnim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(sheetAnim, { toValue: feedback ? 1 : 0, duration: 240, useNativeDriver: true }).start();
  }, [feedback, sheetAnim]);

  useEffect(() => {
    let cancelled = false;
    const variety = Promise.race([
      loadSpanishVariety(),
      new Promise<string>((resolve) => setTimeout(() => resolve(getSpanishVariety()), 1500)),
    ]).catch(() => getSpanishVariety());
    Promise.all([getMissedQuestions(levelPath), variety]).then(([all, v]) => {
      if (cancelled) return;
      const now = Date.now();
      // Latin America learners aren't drilled on vosotros forms (see
      // vosotros.ts); those questions stay in the pool, just unasked.
      const skipVosotros = v === "latam" && courseOfLevelPath(levelPath) === "es";
      // Everything due: new misses are due immediately, older ones come
      // back on their spaced schedule.
      const pool = all.filter((q) => isMissedQuestionDue(q, now) && !(skipVosotros && touchesVosotros(JSON.stringify(q.exercise))));
      setQueue(pool);
      setTotalQuestions(pool.length);
      setPhase("intro");
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [levelPath]);

  async function finishSession() {
    await removeMissedQuestions(levelPath, Array.from(forgottenIdsRef.current));
    await recordMissedQuestionReviews(
      levelPath,
      Array.from(correctIdsRef.current, (id) => ({ id, correct: true }))
    );
    await markReviewBatchDone(levelPath, batch);
    // Finishing a review counts the day, however short it was.
    if (answeredRef.current > 0) await creditStudy(0, { counts: true });
    setPhase("complete");
  }

  function startDrilling() {
    if (queue.length === 0) {
      void finishSession();
    } else {
      setPhase("drilling");
    }
  }

  function handleChecked(current: MissedQuestion, correct: boolean, explanation: string) {
    // Each answer toward today's goal; the fifth also counts the day
    // toward the streak (see studyCredit.ts).
    answeredRef.current += 1;
    void creditStudy(QUESTION_MINUTES, { counts: answeredRef.current >= STREAK_MIN_REVIEW_QUESTIONS });
    void recordAttempt(
      `${levelPath}:${current.id}`,
      current.exercise.meta?.concepts ?? [lessonConceptId(levelPath, current.lessonSlug)],
      correct ? "good" : "again",
      "review"
    );
    if (correct) {
      correctIdsRef.current.add(current.id);
      setMasteredCount((c) => c + 1);
      setFeedback({ correct: true, explanation, forgotten: false });
      return;
    }
    const nextMiss = (missCounts[current.id] ?? 0) + 1;
    setMissCounts((prev) => ({ ...prev, [current.id]: nextMiss }));
    const forgotten = nextMiss >= FORGET_AFTER_MISSES;
    if (forgotten) {
      forgottenIdsRef.current.add(current.id);
      setForgottenCount((c) => c + 1);
    }
    setFeedback({ correct: false, explanation, forgotten });
  }

  function goNext() {
    const current = queue[0];
    const forgotten = feedback?.forgotten ?? false;
    const wasCorrect = feedback?.correct ?? false;
    setFeedback(null);
    setQueue((prev) => {
      const rest = prev.slice(1);
      // Recycle: goes back on the end of the queue unless it was just
      // answered correctly or just got forgotten.
      if (!wasCorrect && !forgotten && current) return [...rest, current];
      return rest;
    });
  }

  useEffect(() => {
    if (phase === "drilling" && queue.length === 0 && !feedback) {
      void finishSession();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, queue.length, feedback]);

  const current = queue[0];
  const lang = langForLevelPath(levelPath);
  // The review's audio is made ready from the intro on, so it is usually
  // done before Start; if not, a short "Getting the audio ready" wait.
  const audio = useAudioPreload(phase === "loading" ? null : `${levelPath}/${batch}`, () =>
    queue.flatMap((q) => exerciseSpeech(q.exercise, lang))
  );
  useWarmSpeech(audio.ready && phase === "drilling", () => queue.slice(0, 2).flatMap((q) => exerciseSpeech(q.exercise, lang)), [
    queue,
    phase,
  ]);
  const sheetTranslateY = sheetAnim.interpolate({ inputRange: [0, 1], outputRange: [260, 0] });

  if (phase === "loading") return <View style={s.screen} />;

  return (
    <View style={s.screen}>
      <ScrollView contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
        {phase === "intro" && (
          <View>
            <Text style={s.kicker}>Review · {batch * 4} lessons done</Text>
            <Text style={s.title}>Catch-up drill</Text>
            {totalQuestions > 0 ? (
              <Text style={s.body}>
                {totalQuestions} question{totalQuestions === 1 ? "" : "s"} to review -- ones you missed or
                flagged recently, plus older ones that are due again. Get one wrong and it comes back around; miss the same one 3 times
                and it's dropped so it stops repeating.
              </Text>
            ) : (
              <Text style={s.body}>Nothing to review -- nothing you missed is due right now.</Text>
            )}
            <Pressable accessibilityLabel={`${totalQuestions > 0 ? "Start review" : "Continue"}`} accessibilityRole="button" style={s.bigBtn} onPress={startDrilling}>
              <Text style={s.bigBtnText}>{totalQuestions > 0 ? "Start review" : "Continue"}</Text>
            </Pressable>
          </View>
        )}

        {phase === "drilling" && current && !audio.ready && <AudioGate {...audio} style={{ margin: 0 }} />}

        {phase === "drilling" && current && audio.ready && (
          <View>
            <Text style={s.badge}>{queue.length} left · from Lesson {current.lessonNumber}</Text>
            <ExerciseBlock
              key={`${current.id}-${missCounts[current.id] ?? 0}`}
              exercise={current.exercise}
              index={0}
              hideIndexLabel
              showInlineFeedback={false}
              lang={lang}
              onChecked={(correct, explanation) => handleChecked(current, correct, explanation)}
            />
          </View>
        )}

        {phase === "complete" && (
          <View style={s.completeWrap}>
            <View style={s.completeBadge}>
              <Text style={{ fontSize: 38 }}>✅</Text>
            </View>
            <Text style={s.title}>Review complete</Text>
            {totalQuestions > 0 ? (
              <Text style={s.body}>
                {masteredCount} mastered{forgottenCount > 0 ? `, ${forgottenCount} set aside` : ""} out of{" "}
                {totalQuestions}.
              </Text>
            ) : (
              <Text style={s.body}>Nothing needed reviewing this time.</Text>
            )}
            <Pressable accessibilityLabel="Back to lessons" accessibilityRole="button" style={s.bigBtn} onPress={() => navigation.goBack()}>
              <Text style={s.bigBtnText}>Back to lessons</Text>
            </Pressable>
          </View>
        )}
      </ScrollView>

      {feedback && phase === "drilling" && (
        <Animated.View
          style={[
            s.feedbackSheet,
            feedback.correct ? s.feedbackSheetCorrect : s.feedbackSheetWrong,
            { transform: [{ translateY: sheetTranslateY }] },
          ]}
        >
          <Text style={[s.feedbackTitle, feedback.correct ? s.feedbackTitleCorrect : s.feedbackTitleWrong]}>
            {feedback.correct ? "Correct!" : feedback.forgotten ? "Not quite -- moving on." : "Not quite -- try again later."}
          </Text>
          <Text style={s.feedbackBody}>{feedback.explanation}</Text>
          <Pressable accessibilityLabel="Continue" accessibilityRole="button"
            style={[s.bigBtn, { backgroundColor: feedback.correct ? "#16a34a" : "#dc2626" }]}
            onPress={goNext}
          >
            <Text style={s.bigBtnText}>Continue</Text>
          </Pressable>
        </Animated.View>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#FAF7F2" },
  content: { padding: 20, paddingBottom: 40 },
  kicker: { fontSize: 11, fontWeight: "700", letterSpacing: 0.5, textTransform: "uppercase", color: "#8B0000", marginBottom: 6 },
  title: { fontSize: 24, fontWeight: "800", color: "#2A1513", marginBottom: 10 },
  body: { fontSize: 15, lineHeight: 22, color: "#2A1513cc", marginBottom: 10 },
  badge: { fontSize: 12, color: "#2A151366", textTransform: "uppercase", marginBottom: 4, fontWeight: "600" },
  bigBtn: { backgroundColor: "#8B0000", borderRadius: 999, paddingVertical: 15, alignItems: "center", marginTop: 18 },
  bigBtnText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  completeWrap: { alignItems: "center", paddingTop: 40 },
  completeBadge: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: "#8B0000",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },
  feedbackSheet: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 28,
    borderTopWidth: 2,
  },
  feedbackSheetCorrect: { backgroundColor: "#16a34a1a", borderTopColor: "#16a34a" },
  feedbackSheetWrong: { backgroundColor: "#dc26261a", borderTopColor: "#dc2626" },
  feedbackTitle: { fontSize: 16, fontWeight: "800", marginBottom: 4 },
  feedbackTitleCorrect: { color: "#15803d" },
  feedbackTitleWrong: { color: "#b91c1c" },
  feedbackBody: { fontSize: 13.5, color: "#2A1513cc", lineHeight: 19 },
});
