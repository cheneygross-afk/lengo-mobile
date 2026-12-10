import { useCallback, useEffect, useRef, useState } from "react";
import { View, Text, Pressable, StyleSheet, ScrollView } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { AppStackParamList } from "@/navigation/types";
import { useAuth } from "@/lib/auth/AuthContext";
import TranslateBar from "@/components/TranslateBar";
import PhraseOfTheDay from "@/components/PhraseOfTheDay";
import GlowBackground from "@/ui/GlowBackground";
import FeatureTile, { TILE_COLORS } from "@/ui/FeatureTile";
import { FlashcardPreview, LessonPreview, ReviewPreview, StoryPreview, TalkPreview, VerbPreview, WritingPreview } from "@/ui/FeaturePreviews";
import { loadAppSurvey } from "@/lib/appSurvey";
import { Icon } from "@/ui/Icon";
import { card, cardShadow, colors, fonts, wordmarkText } from "@/ui/theme";
import { readJSON, writeJSON } from "@/lib/storage/asyncStore";
import { LESSON_SOURCES } from "@/lib/lessons/registry";
import { getCompletedMap, syncCompletedMapFromCloud } from "@/lib/lessons/completion";
import { displayTitle, spanishLevel } from "@/lib/lessons/levels";
import { loadFlashcards } from "@/lib/flashcards/store";
import { getDueCardsForToday, loadPrefsLocal, syncPrefs } from "@/lib/learnerPrefs";
import { getStudySummary, syncStudyDays } from "@/lib/studyDays";
import {
  getFrenchReviewCounts,
  getGermanReviewCounts,
  getPortugueseReviewCounts,
  getKoreanReviewCounts,
  getItalianReviewCounts,
  getTodaysReviewCounts,
  seedScheduleFromCompletions } from "@/lib/todaysReview";
import { todaysReviewTotal } from "@/lib/dailyReview";
import { SPANISH_LEVEL_ORDER, nextLessonToContinue, type ContinueLesson, type LearnerPrefs } from "@/lib/learnerPlan";
import { formatMinutes } from "@/lib/duration";
import { getSpanishVariety } from "@/lib/spanishVariety";
import { VOSOTROS_ONLY_LESSONS } from "@/lib/vosotrosOnlyLessons";
import { courseOfLevelPath } from "@/lib/courses";
import { FRENCH_LEVELS, loadFrenchLevel, nextFrenchLesson } from "@/lib/lessons/french";
import { GERMAN_LEVELS, loadGermanLevel, nextGermanLesson } from "@/lib/lessons/german";
import { PORTUGUESE_LEVELS, loadPortugueseLevel, nextPortugueseLesson } from "@/lib/lessons/portuguese";
import { KOREAN_PATH_LEVELS, loadKoreanLevel, nextKoreanLesson } from "@/lib/lessons/korean";
import { ITALIAN_PATH_LEVELS, loadItalianLevel, nextItalianLesson } from "@/lib/lessons/italian";
import { ITALIAN_TOOLS, italianToolsSummary } from "@/lib/italianTools";
import {
  REMOTE_COURSE_LEVELS,
  loadRemoteCourseLevel,
  nextRemoteCourseLesson,
  type RemoteCourseId,
} from "@/lib/lessons/remoteCourses";

import { APP_COURSES, APP_NAME, IS_LANGUAGES_APP } from "@/lib/appVariant";
import { carryOver, firstStepToDo, keptCourse, loadNewCourse, tracksOf, type Maps, type NewStep } from "@/lib/lessons/newCourse";

type Props = NativeStackScreenProps<AppStackParamList, "Home">;

type Language = "es" | "fr" | "de" | "pt" | "ja" | "zh" | "ko" | "it" | "en";

// French's, German's and Portuguese's "Continue" card: the next lesson on
// its path, worked out only while that course is selected (its lessons
// load on demand, lessons/french.ts, lessons/german.ts, lessons/portuguese.ts).
type CourseNext = { slug: string; levelPath: string; label: string; number: number; title: string } | null;

type LazyCourse = "fr" | "de" | "pt" | "ko" | "it" | "ja" | "zh" | "en";

const isRemoteCourse = (course: LazyCourse): course is RemoteCourseId => course === "ja" || course === "zh" || course === "en";
const isLazyCourse = (language: Language): language is LazyCourse => language !== "es";

async function loadCourseNext(course: LazyCourse, fromCloud: boolean): Promise<CourseNext> {
  // Japanese, Chinese and English share one implementation (lessons/remoteCourses.ts).
  if (isRemoteCourse(course)) {
    const levels = REMOTE_COURSE_LEVELS[course];
    const maps = await Promise.all(
      levels.map((l) => (fromCloud ? syncCompletedMapFromCloud(l.levelPath) : getCompletedMap(l.levelPath)))
    );
    const found = await nextRemoteCourseLesson(course, Object.fromEntries(levels.map((l, i) => [l.levelPath, maps[i]])));
    if (!found) return null;
    const data = await loadRemoteCourseLevel(found.level.levelPath);
    return {
      slug: found.lesson.slug,
      levelPath: found.level.levelPath,
      label: found.level.label,
      number: found.lesson.number,
      title: displayTitle(found.lesson, data.lessons),
    };
  }
  const levels: { levelPath: string }[] =
    course === "fr"
      ? FRENCH_LEVELS
      : course === "de"
        ? GERMAN_LEVELS
        : course === "pt"
          ? PORTUGUESE_LEVELS
          : course === "ko"
            ? KOREAN_PATH_LEVELS
            : ITALIAN_PATH_LEVELS;
  const maps = await Promise.all(
    levels.map((l) => (fromCloud ? syncCompletedMapFromCloud(l.levelPath) : getCompletedMap(l.levelPath)))
  );
  const completed = Object.fromEntries(levels.map((l, i) => [l.levelPath, maps[i]]));
  const found =
    course === "fr"
      ? await nextFrenchLesson(completed)
      : course === "de"
        ? await nextGermanLesson(completed)
        : course === "pt"
          ? await nextPortugueseLesson(completed)
          : course === "ko"
            ? await nextKoreanLesson(completed)
            : await nextItalianLesson(completed);
  if (!found) return null;
  const data =
    course === "fr"
      ? await loadFrenchLevel(found.level.key as Parameters<typeof loadFrenchLevel>[0])
      : course === "de"
        ? await loadGermanLevel(found.level.key as Parameters<typeof loadGermanLevel>[0])
        : course === "pt"
          ? await loadPortugueseLevel(found.level.key as Parameters<typeof loadPortugueseLevel>[0])
          : course === "ko"
            ? await loadKoreanLevel(found.level.key as Parameters<typeof loadKoreanLevel>[0])
            : await loadItalianLevel(found.level.key as Parameters<typeof loadItalianLevel>[0]);
  return {
    slug: found.lesson.slug,
    levelPath: found.level.levelPath,
    label: found.level.label,
    number: found.lesson.number,
    title: displayTitle(found.lesson, data.lessons),
  };
}

const LANGUAGE_STORAGE_KEY = "deepend-selected-language";

// The courses this app shows (appVariant.ts): Spanish alone in Deep End:
// Learn Spanish, every other course in Deep End Languages. A course Home
// has no section for yet is left out.
const LANGUAGE_NAMES: Record<Language, string> = {
  es: "Spanish",
  ja: "Japanese",
  zh: "Chinese",
  fr: "French",
  de: "German",
  pt: "Portuguese",
  it: "Italian",
  ko: "Korean",
  en: "English",
};
const APP_LANGUAGES: Language[] = APP_COURSES.filter((c): c is Language => c in LANGUAGE_NAMES);
const DEFAULT_LANGUAGE: Language = APP_LANGUAGES[0];

const SPANISH_LESSONS_BY_LEVEL = Object.fromEntries(
  SPANISH_LEVEL_ORDER.map((lp) => [lp, LESSON_SOURCES[lp].lessons])
);

// What the top of Home shows: the next lesson on the learner's path,
// what's due in today's review (Spanish: missed questions, the daily mix
// and flashcards; Japanese: flashcards), the streak (synced with the
// account), and today's minutes toward the goal.
type Summary = {
  prefs: LearnerPrefs;
  next: ContinueLesson | null;
  hasSpanishProgress: boolean;
  dueByLang: Record<Language, number>;
  streak: number;
  studiedToday: boolean;
  minutesToday: number;
  /** Has this learner ever studied (any day, any minutes)? */
  everStudied: boolean;
};

async function loadSummary(fromCloud: boolean): Promise<Summary> {
  const prefs = fromCloud ? await syncPrefs() : await loadPrefsLocal();
  const maps = await Promise.all(
    SPANISH_LEVEL_ORDER.map((lp) => (fromCloud ? syncCompletedMapFromCloud(lp) : getCompletedMap(lp)))
  );
  const completed = Object.fromEntries(SPANISH_LEVEL_ORDER.map((lp, i) => [lp, maps[i]]));
  const cards = Object.values(await loadFlashcards());
  const ja = cards.filter((c) => courseOfLevelPath(c.levelPath) === "ja");
  const zh = cards.filter((c) => courseOfLevelPath(c.levelPath) === "zh");
  const en = cards.filter((c) => courseOfLevelPath(c.levelPath) === "en");
  const study = fromCloud ? await syncStudyDays() : await getStudySummary();
  // Lessons finished before the daily review mix existed (or on the
  // website) join it once their completions are here.
  if (fromCloud) await seedScheduleFromCompletions();
  return {
    prefs,
    // A Latin America learner never gets the lessons about vosotros.
    next: nextLessonToContinue(
      getSpanishVariety() === "latam"
        ? Object.fromEntries(
            Object.entries(SPANISH_LESSONS_BY_LEVEL).map(([lp, ls]) => [lp, ls?.filter((l) => !VOSOTROS_ONLY_LESSONS.has(l.slug))]),
          )
        : SPANISH_LESSONS_BY_LEVEL,
      completed,
      prefs.startLevel
    ),
    hasSpanishProgress: maps.some((m) => Object.values(m).some(Boolean)),
    dueByLang: {
      es: todaysReviewTotal(await getTodaysReviewCounts()),
      fr: todaysReviewTotal(await getFrenchReviewCounts()),
      de: todaysReviewTotal(await getGermanReviewCounts()),
      pt: todaysReviewTotal(await getPortugueseReviewCounts()),
      ja: (await getDueCardsForToday(ja, prefs)).length,
      zh: (await getDueCardsForToday(zh, prefs)).length,
      en: (await getDueCardsForToday(en, prefs)).length,
      ko: todaysReviewTotal(await getKoreanReviewCounts()),
      it: todaysReviewTotal(await getItalianReviewCounts()),
    },
    streak: study.streak.current,
    studiedToday: study.streak.studiedToday,
    minutesToday: study.minutesToday,
    everStudied: study.streak.longest > 0 || study.streak.current > 0 || study.minutesToday > 0,
  };
}

export default function HomeScreen({ navigation }: Props) {
  const { session } = useAuth();
  const [language, setLanguage] = useState<Language>(DEFAULT_LANGUAGE);

  useFocusEffect(
    useCallback(() => {
      readJSON<Language>(LANGUAGE_STORAGE_KEY, DEFAULT_LANGUAGE).then((saved) => {
        // A language this app doesn't offer (saved by an older version)
        // falls back to the app's first course.
        setLanguage(APP_LANGUAGES.includes(saved) ? saved : DEFAULT_LANGUAGE);
      });
    }, [])
  );

  // The feedback survey card (Spanish app, signed in, not answered yet).
  const [surveyMonths, setSurveyMonths] = useState<number | null>(null);
  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      void loadAppSurvey().then((info) => {
        if (!cancelled) setSurveyMonths(info && !info.done ? info.months : null);
      });
      return () => {
        cancelled = true;
      };
    }, [session?.user?.id])
  );

  const [summary, setSummary] = useState<Summary | null>(null);
  const syncedRef = useRef(false);
  const onboardingShownRef = useRef(false);

  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      (async () => {
        // Local numbers right away; the first focus also merges in the
        // account's prefs and lesson completions from the website.
        const local = await loadSummary(false);
        if (cancelled) return;
        setSummary(local);
        if (syncedRef.current) return;
        syncedRef.current = true;
        const synced = await loadSummary(true);
        if (cancelled) return;
        setSummary(synced);
        // First run: set up a starting level and daily goal -- unless
        // it's been done (here or on the website) or this account
        // already has lessons done, which predates setup existing.
        // (The setup is the Spanish course's; Deep End Languages opens
        // on Home, where the language pills are the first choice.)
        if (!IS_LANGUAGES_APP && !onboardingShownRef.current && synced.prefs.onboardedAt === null && !synced.hasSpanishProgress) {
          onboardingShownRef.current = true;
          navigation.navigate("Onboarding");
        }
      })();
      return () => {
        cancelled = true;
      };
    }, [navigation])
  );

  // The new Spanish course (lessons/newCourse.ts), when the website has
  // everyone on it: Continue and Lessons open it, as on the website.
  // undefined until known; null: not available (offline the very first
  // time, or not live), so the current course shows as before.
  const [newNext, setNewNext] = useState<{ step: NewStep | null; label: string } | null | undefined>(undefined);
  useFocusEffect(
    useCallback(() => {
      if (IS_LANGUAGES_APP || !summary) return;
      let cancelled = false;
      void (async () => {
        const c = (await keptCourse()) ?? (await loadNewCourse());
        const fresh = c ? (await loadNewCourse()) ?? c : null;
        if (cancelled) return;
        if (!fresh || !fresh.live) return setNewNext(null);
        const tracks = tracksOf(fresh);
        const maps: Maps = await carryOver(fresh, Object.fromEntries(await Promise.all(tracks.map(async (t) => [t, await getCompletedMap(t)] as const))));
        const step = firstStepToDo(fresh, (st) => !!maps[st.track]?.[st.slug]) ?? null;
        const unit = step ? fresh.units.find((u) => `${u.level}/${u.unit}` === step.unit) : undefined;
        const level = fresh.levels.find((l) => l.levelPath === unit?.level)?.label ?? "";
        if (!cancelled) setNewNext({ step, label: unit ? `Continue · ${level} · ${unit.spanishScreens ? "Unidad" : "Unit"} ${unit.unit}` : "" });
      })().catch(() => {
        if (!cancelled) setNewNext(null);
      });
      return () => {
        cancelled = true;
      };
    }, [summary])
  );

  // French's, German's or Portuguese's continue card, read while that course is
  // selected: local completions first, then once more with the account's
  // merged in.
  const [courseNext, setCourseNext] = useState<{ course: LazyCourse; next: CourseNext } | undefined>(undefined);
  const courseSyncedRef = useRef<Record<string, boolean>>({});
  useFocusEffect(
    useCallback(() => {
      if (!isLazyCourse(language)) return;
      const course = language;
      let cancelled = false;
      (async () => {
        const local = await loadCourseNext(course, false);
        if (cancelled) return;
        setCourseNext({ course, next: local });
        if (courseSyncedRef.current[course]) return;
        courseSyncedRef.current[course] = true;
        const synced = await loadCourseNext(course, true);
        if (!cancelled) setCourseNext({ course, next: synced });
      })().catch(() => {});
      return () => {
        cancelled = true;
      };
    }, [language])
  );

  function selectLanguage(next: Language) {
    setLanguage(next);
    void writeJSON(LANGUAGE_STORAGE_KEY, next);
  }

  const goal = summary?.prefs.dailyGoalMinutes ?? 0;
  const goalPct = summary && goal ? Math.min(100, Math.round((summary.minutesToday / goal) * 100)) : 0;
  const dueCount = summary?.dueByLang[language] ?? 0;

  const studyToolsBody =
    language === "fr"
      ? "Grammar guides, verb conjugation, DELF and DALF practice and the glossary."
      : language === "de"
        ? "Grammar guides, verb conjugation, Goethe-Zertifikat practice and the glossary."
        : language === "pt"
          ? "Grammar guides, verb conjugation, Celpe-Bras practice and the glossary."
          : language === "ko"
            ? "Grammar guides, verb conjugation, TOPIK practice, writing and the glossary."
            : language === "it"
              ? italianToolsSummary()
              : "Grammar guides, verb conjugation, DELE practice and the glossary.";

  return (
    <View style={styles.flex}>
      <GlowBackground />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.centerSection}>
          <View style={styles.heading}>
            <Text style={[styles.title, APP_NAME.length > 10 && styles.titleLong]}>{wordmarkText(APP_NAME)}</Text>
          </View>

          {/* One course (the Spanish app) needs no language switcher. */}
          {APP_LANGUAGES.length > 1 && (
            <View style={styles.langRow}>
              {APP_LANGUAGES.map((l) => (
                <LangPill key={l} label={LANGUAGE_NAMES[l]} active={language === l} onPress={() => selectLanguage(l)} />
              ))}
            </View>
          )}

          {summary && language === "es" && newNext && (
            newNext.step ? (
              <ContinueCard
                label={newNext.label}
                title={newNext.step.title}
                note={newNext.step.minutes ? `About ${newNext.step.minutes} minutes` : undefined}
                cta="Start lesson"
                onPress={() => newNext.step && navigation.navigate("LessonRunner", { slug: newNext.step.slug, levelPath: newNext.step.track, newStep: newNext.step.key })}
              />
            ) : (
              <ContinueCard label="All caught up" title="Every lesson is done. ¡Felicidades!" onPress={() => navigation.navigate("NewCourse")} />
            )
          )}

          {summary && language === "es" && newNext === null && (
            summary.next ? (
              <ContinueCard
                label={`Continue · ${spanishLevel(summary.next.levelPath).label} · Lesson ${summary.next.number}`}
                title={summary.next.title}
                cta="Start lesson"
                onPress={() => navigation.navigate("LessonRunner", { slug: summary.next!.slug })}
              />
            ) : (
              <ContinueCard
                label="All caught up"
                title="Every required lesson from your starting level up is done."
                onPress={() => navigation.navigate("SpanishLevels")}
              />
            )
          )}

          {courseNext && courseNext.course === language && (
            courseNext.next ? (
              <ContinueCard
                label={`Continue · ${courseNext.next.label} · Lesson ${courseNext.next.number}`}
                title={courseNext.next.title}
                cta="Start lesson"
                onPress={() =>
                  courseNext.next &&
                  navigation.navigate("LessonRunner", { slug: courseNext.next.slug, levelPath: courseNext.next.levelPath })
                }
              />
            ) : (
              <ContinueCard
                label="All caught up"
                title="Every required lesson from beginner to mastery is done."
                onPress={() => {
                  const c = courseNext.course;
                  if (isRemoteCourse(c)) navigation.navigate("CourseLevels", { course: c });
                  else
                    navigation.navigate(
                      c === "fr" ? "FrenchLevels" : c === "de" ? "GermanLevels" : c === "pt" ? "PortugueseLevels" : c === "ko" ? "KoreanLevels" : "ItalianLevels"
                    );
                }}
              />
            )
          )}

          {/* Phrase of the day from the learner's dialect (src/lib/dialects). */}
          {summary && <PhraseOfTheDay course={language} onMore={() => navigation.navigate("Phrase", { course: language })} />}

          {/* A brand-new learner saw three zeros here (0m, 0 to review,
              0 days), which reads as a scorecard they're failing (app review
              2026-12-10). The stats appear once they've studied. */}
          {summary && (summary.everStudied || dueCount > 0) && (
            <View style={styles.statsRow}>
              <View style={styles.stat}>
                <View style={styles.statHead}>
                  <Icon name="clock" size={14} color={colors.sea} strokeWidth={2} />
                  <Text style={styles.statLabel}>Today</Text>
                </View>
                <Text style={styles.statValue}>{formatMinutes(summary.minutesToday)}</Text>
                <Text style={styles.statHint}>of {formatMinutes(goal)}</Text>
                <View style={styles.bar}>
                  <View
                    style={[styles.barFill, { width: `${goalPct}%` }, goalPct >= 100 && styles.barFillDone]}
                  />
                </View>
              </View>
              <Pressable
                style={({ pressed }) => [styles.stat, pressed && styles.pressed]}
                onPress={() =>
                  language === "es"
                    ? navigation.navigate("TodayReview")
                    : language === "fr" || language === "de" || language === "pt" || language === "ko" || language === "it"
                      ? navigation.navigate("TodayReview", { lang: language })
                      : navigation.navigate("Flashcards", { lang: language })
                }
              >
                <View style={styles.statHead}>
                  <Icon name="review" size={14} color={colors.foreground} strokeWidth={2} />
                  <Text style={styles.statLabel}>
                    {language === "es" || language === "fr" || language === "de" || language === "pt" || language === "ko" || language === "it" ? "Review" : "Due"}
                  </Text>
                </View>
                <Text style={styles.statValue}>{dueCount}</Text>
                <Text style={[styles.statHint, dueCount > 0 && styles.statHintAction]}>{dueCount > 0 ? "Review →" : "Caught up"}</Text>
              </Pressable>
              <View style={styles.stat}>
                <View style={styles.statHead}>
                  <Icon name="flame" size={14} color="#B4741A" strokeWidth={2} />
                  <Text style={styles.statLabel}>Streak</Text>
                </View>
                <Text style={styles.statValue}>{summary.streak}</Text>
                <Text style={styles.statHint}>
                  {summary.streak === 1 ? "day" : "days"}
                  {summary.studiedToday ? " ✓" : ""}
                </Text>
              </View>
            </View>
          )}

          <Text style={styles.sectionLabel}>Your course</Text>
          <View style={styles.cards}>
            {language === "es" ? (
              <FeatureTile icon="lessons" bg={TILE_COLORS.red} preview={<LessonPreview lang={language} />} title="Lessons" body="One idea per lesson, taught and then practiced." onPress={() => navigation.navigate(newNext === null ? "SpanishLevels" : "NewCourse")} />
            ) : language === "fr" ? (
              <FeatureTile icon="lessons" bg={TILE_COLORS.red} preview={<LessonPreview lang={language} />} title="Lessons" body="Structured lessons, from beginner to mastery." onPress={() => navigation.navigate("FrenchLevels")} />
            ) : language === "de" ? (
              <FeatureTile icon="lessons" bg={TILE_COLORS.red} preview={<LessonPreview lang={language} />} title="Lessons" body="Structured lessons, from beginner to mastery." onPress={() => navigation.navigate("GermanLevels")} />
            ) : language === "pt" ? (
              <FeatureTile icon="lessons" bg={TILE_COLORS.red} preview={<LessonPreview lang={language} />} title="Lessons" body="Structured lessons, from beginner to mastery." onPress={() => navigation.navigate("PortugueseLevels")} />
            ) : language === "ko" ? (
              <FeatureTile icon="lessons" bg={TILE_COLORS.red} preview={<LessonPreview lang={language} />} title="Lessons" body="Hangul, then lessons from beginner to mastery." onPress={() => navigation.navigate("KoreanLevels")} />
            ) : language === "it" ? (
              <FeatureTile icon="lessons" bg={TILE_COLORS.red} preview={<LessonPreview lang={language} />} title="Lessons" body="Structured lessons, from beginner to mastery." onPress={() => navigation.navigate("ItalianLevels")} />
            ) : language === "ja" ? (
              <FeatureTile icon="lessons" bg={TILE_COLORS.red} preview={<LessonPreview lang={language} />} title="Lessons" body="Hiragana and katakana, then lessons from beginner to mastery." onPress={() => navigation.navigate("CourseLevels", { course: "ja" })} />
            ) : language === "zh" ? (
              <FeatureTile icon="lessons" bg={TILE_COLORS.red} preview={<LessonPreview lang={language} />} title="Lessons" body="Pinyin and tones, then lessons from HSK 1 to HSK 9." onPress={() => navigation.navigate("CourseLevels", { course: "zh" })} />
            ) : (
              <FeatureTile icon="lessons" bg={TILE_COLORS.red} preview={<LessonPreview lang={language} />} title="Lecciones" body="Inglés para hispanohablantes, de principiante a maestría." onPress={() => navigation.navigate("CourseLevels", { course: "en" })} />
            )}

            {/* Talk with Luz, the AI conversation partner (Spanish only;
                plan-only, TalkScreen shows the lock otherwise). */}
            {language === "es" && (
              <FeatureTile icon="writing" bg={TILE_COLORS.deepSea} preview={<TalkPreview />}
                kicker="New"
                title="Talk with Luz"
                body="Chat in Spanish any time. She fixes your mistakes as you go."
                onPress={() => navigation.navigate("Talk")}
              />
            )}

            <FeatureTile icon="flashcards" bg={TILE_COLORS.orange} preview={<FlashcardPreview lang={language} />}
              title="Flashcards"
              body="Review vocabulary due today."
              onPress={() => navigation.navigate("Flashcards", { lang: language })}
            />

            {/* No Japanese readings exist yet -- same as the website's own
                Japanese nav section, which has no Readings entry -- so
                this card is Spanish-only rather than linking to an empty
                screen. */}
            {language === "es" && (
              <FeatureTile icon="readings" bg={TILE_COLORS.sea} preview={language === "es" ? <StoryPreview /> : undefined} title="Readings" body="Free short stories and book picks, any length." onPress={() => navigation.navigate("ReadingLevels")} />
            )}
            {(language === "fr" || language === "de") && (
              <FeatureTile icon="readings" bg={TILE_COLORS.sea}
                title="Stories"
                body="Graded short stories with audio, translations and comprehension questions."
                onPress={() => navigation.navigate("ReadingLevels", { lang: language })}
              />
            )}
            {(language === "pt" || language === "ko" || language === "it") && (
              <FeatureTile icon="readings" bg={TILE_COLORS.sea}
                title="Stories"
                body="Graded short stories with audio and comprehension questions. Tap any word for its meaning."
                onPress={() => navigation.navigate("ReadingLevels", { lang: language })}
              />
            )}

            {language === "fr" || language === "de" || language === "pt" || language === "ko" || language === "it" ? (
              <FeatureTile icon="review" bg={TILE_COLORS.brick} preview={<ReviewPreview lang={language} />}
                title="Today's review"
                body={`Questions you missed in your ${
                  language === "fr"
                    ? "French"
                    : language === "de"
                      ? "German"
                      : language === "pt"
                        ? "Portuguese"
                        : language === "ko"
                          ? "Korean"
                          : "Italian"
                } lessons, then flashcards due today.`}
                onPress={() => navigation.navigate("TodayReview", { lang: language })}
              />
            ) : language === "es" ? (
              <FeatureTile icon="review" bg={TILE_COLORS.brick} preview={<ReviewPreview lang={language} />}
                title="Today's review"
                body="Missed questions, earlier lessons and flashcards due today, in one place."
                onPress={() => navigation.navigate("TodayReview")}
              />
            ) : (
              <FeatureTile icon="review" bg={TILE_COLORS.brick} title="Review" body="Lessons you saved to try again." onPress={() => navigation.navigate("Review", { lang: language })} />
            )}

            {/* Writing practice in every language, like the website's
                Writing tile on each course page. */}
            {/* Korean's writing practice is in its Study Tools (with every
                unit's writing tasks), not on Home. */}
            {language !== "ko" && language !== "en" && (
              <FeatureTile icon="writing" bg={TILE_COLORS.rust} preview={language === "es" ? <WritingPreview /> : undefined}
                title="Writing"
                body="Write a few lines and get feedback on each one."
                onPress={() => navigation.navigate("Writing", { lang: language })}
              />
            )}

            {/* Grammar guides, verb conjugation, exam practice and the
                glossary -- grouped behind one card, like the website's
                Study Tools menu entry. The placement test lives on that
                screen and in Settings rather than here: most learners
                take it once. */}
            {/* Italian: only once it has a tool (lib/italianTools.ts). */}
            {(language === "es" ||
              language === "fr" ||
              language === "de" ||
              language === "pt" ||
              language === "ko" ||
              (language === "it" && ITALIAN_TOOLS.length > 0)) && (
              <FeatureTile icon="tools" bg={TILE_COLORS.ink} preview={language === "es" ? <VerbPreview /> : undefined}
                title="Study Tools"
                body={studyToolsBody}
                onPress={() => (language === "es" ? navigation.navigate("StudyTools") : navigation.navigate("StudyTools", { lang: language }))}
              />
            )}

            {language === "es" && surveyMonths !== null && (
              <FeatureTile icon="notes" bg={TILE_COLORS.amber}
                title={`Get ${surveyMonths} free months`}
                body="Tell us what works and what doesn't. About 10 minutes."
                onPress={() => navigation.navigate("FeedbackSurvey")}
              />
            )}
          </View>
        </View>

        <Pressable style={styles.settingsLink} onPress={() => navigation.navigate("Settings")}>
          <Text style={styles.settingsLinkText}>Settings</Text>
        </Pressable>
      </ScrollView>

      {/* Only on Home (screen 3) -- not globally across the app, and not
          on the lesson player (screen 4). See components/TranslateBar.
          It's a screen-pinned overlay (position: absolute in its own
          styles) so opening it, or the keyboard coming up while typing
          in it, covers whatever's behind it instead of shifting/
          squeezing this screen's own layout -- nothing here needs to
          react to it opening. */}
      {/* The translator covers Spanish, French, German, Portuguese, Japanese and Italian (it-en / en-it). */}
      {language !== "zh" && language !== "ko" && language !== "en" && <TranslateBar language={language} />}
    </View>
  );
}

function LangPill({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  return (
    <Pressable style={[styles.langPill, active && styles.langPillActive]} onPress={onPress}>
      <Text style={[styles.langPillText, active && styles.langPillTextActive]}>{label}</Text>
    </Pressable>
  );
}

// The deep-red "pick up where you left off" card, with the website's
// saffron call-to-action pill. The circles are static decoration.
function ContinueCard({ label, title, note, cta, onPress }: { label: string; title: string; note?: string; cta?: string; onPress: () => void }) {
  return (
    <Pressable style={({ pressed }) => [styles.continueCard, pressed && styles.pressed]} onPress={onPress}>
      <View pointerEvents="none" style={styles.continueGlowA} />
      <View pointerEvents="none" style={styles.continueGlowB} />
      <Text style={styles.continueLabel}>{label}</Text>
      <Text style={styles.continueTitle}>{title}</Text>
      {note ? <Text style={styles.continueNote}>{note}</Text> : null}
      {cta && (
        <View style={styles.continueCta}>
          <Text style={styles.continueCtaText}>{cta}</Text>
          <Icon name="arrow" size={16} color={colors.ink} strokeWidth={2.2} />
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  // flexGrow (not flex) so short content still centers and longer
  // content scrolls; the bottom padding clears the pinned TranslateBar.
  container: { flexGrow: 1, paddingHorizontal: 22, paddingTop: 40, paddingBottom: 96 },
  // Title + subtitle + the access cards are one block, centered in the
  // space above the settings link -- rather than pinned to the top,
  // which read as "Deep End" sitting uncomfortably high with the cards
  // crowded right underneath it.
  centerSection: { flex: 1, justifyContent: "center", gap: 18 },
  heading: { alignItems: "center" },
  // Pacifico's script letters swing past the box the OS measures for them
  // (the "D" on the left, the "p" below, the "d" on the right), so the
  // wordmark gets side padding and a taller line to draw into.
  title: {
    fontFamily: fonts.logo,
    fontSize: 38,
    lineHeight: 68,
    paddingHorizontal: 16,
    paddingBottom: 4,
    color: colors.foreground,
  },
  // "Deep End Languages" is twice as long as "Deep End".
  titleLong: { fontSize: 28, lineHeight: 54 },
  langRow: { flexDirection: "row", flexWrap: "wrap", gap: 8, justifyContent: "center" },
  langPill: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: colors.card,
    ...cardShadow,
  },
  langPillActive: { backgroundColor: colors.foreground, borderColor: colors.foreground },
  langPillText: { fontSize: 13, fontWeight: "700", color: colors.foreground },
  langPillTextActive: { color: "#fff" },
  cards: { gap: 12 },
  sectionLabel: {
    fontFamily: fonts.display,
    fontSize: 22,
    color: colors.ink,
    marginTop: 8,
    marginBottom: -4,
    marginLeft: 2,
  },
  pressed: { transform: [{ scale: 0.985 }], opacity: 0.92 },
  continueCard: {
    borderRadius: 22,
    padding: 20,
    backgroundColor: colors.foreground,
    overflow: "hidden",
    ...cardShadow,
  },
  continueGlowA: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    right: -60,
    top: -70,
    backgroundColor: colors.saffron,
    opacity: 0.22,
  },
  continueGlowB: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    right: 40,
    bottom: -80,
    backgroundColor: "#ffffff",
    opacity: 0.06,
  },
  continueLabel: { fontSize: 11.5, fontWeight: "700", letterSpacing: 1, color: colors.saffronSoft, textTransform: "uppercase", opacity: 0.9 },
  continueTitle: { fontFamily: fonts.display, fontSize: 22, lineHeight: 28, color: "#fff", marginTop: 6 },
  continueNote: { fontSize: 13.5, color: "#FFFFFFCC", marginTop: 4 },
  continueCta: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 6,
    marginTop: 16,
    paddingVertical: 9,
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: colors.saffron,
  },
  continueCtaText: { fontSize: 14, fontWeight: "700", color: colors.ink },
  statsRow: { flexDirection: "row", gap: 10 },
  stat: { ...card, flex: 1, padding: 12 },
  statHead: { flexDirection: "row", alignItems: "center", gap: 5 },
  statLabel: { fontSize: 11, fontWeight: "700", letterSpacing: 0.6, color: colors.inkMuted, textTransform: "uppercase" },
  statValue: { fontFamily: fonts.display, fontSize: 24, color: colors.ink, marginTop: 6 },
  statHint: { fontSize: 12, color: colors.inkMuted, marginTop: 2 },
  statHintAction: { color: colors.foreground, fontWeight: "700" },
  bar: { height: 6, borderRadius: 3, backgroundColor: colors.saffronSoft, marginTop: 6, overflow: "hidden" },
  barFill: { height: 6, borderRadius: 3, backgroundColor: colors.saffron },
  barFillDone: { backgroundColor: colors.success },
  settingsLink: { alignItems: "center", paddingVertical: 14 },
  settingsLinkText: { color: colors.inkMuted, fontSize: 14, fontWeight: "600" },
});
