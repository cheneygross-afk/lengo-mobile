import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { AppStackParamList } from "@/navigation/types";
import {
  KO_PLACEMENT_FIRST_LESSON,
  KO_PLACEMENT_LEVEL_NAME,
  KO_PLACEMENT_LEVEL_TOPIK,
  KO_PLACEMENT_PROGRESS_KEY,
  KO_PLACEMENT_TOTAL,
  KO_ROUTER_QUESTIONS,
  koMissedQuestions,
  koPlacementQuestionText,
  nextKoPlacementQuestion,
  normalizeKoPlacementProgress,
  scoreKoPlacementTest,
  type KoPlacementLevel,
  type KoPlacementQuestion,
} from "@/lib/ko-placementTest";
import type { KoreanLevelKey } from "@/lib/lessons/korean";
import { KOREAN_LANG } from "@/lib/speech";
import CoursePlacementTest, { GAPS_TEXT, type PlacementKit } from "@/components/CoursePlacementTest";

type Props = NativeStackScreenProps<AppStackParamList, "KoreanPlacement">;

const LEVEL_KEY: Record<KoPlacementLevel, KoreanLevelKey> = {
  Hangul: "hangul",
  A1: "a1",
  A2: "a2",
  B1: "b1",
  B2: "b2",
  C1: "c1",
  C2: "c2",
};

const LEVEL_NAME = KO_PLACEMENT_LEVEL_NAME;

// The Korean placement test (the website's KoPlacementTestRunner), on the
// shared screen (components/CoursePlacementTest.tsx): from Hangul to
// Mastery, each level shown by name with its TOPIK level, and "Start at"
// opens the level's first lesson. Typed answers use the phone's Korean
// keyboard and the "ko" grading rules; every Hangul word can be tapped.
const KIT: PlacementKit<KoPlacementLevel, KoPlacementQuestion> = {
  title: "Korean placement test",
  lang: KOREAN_LANG,
  levelTag: "KO",
  pathPrefix: "ko",
  levelKey: LEVEL_KEY,
  levelName: LEVEL_NAME,
  // "Beginner · TOPIK 1"; just "Hangul" for the Hangul module.
  levelLabel: (level) => {
    const topik = KO_PLACEMENT_LEVEL_TOPIK[level];
    return topik ? `${LEVEL_NAME[level]} · ${topik}` : LEVEL_NAME[level];
  },
  openLevel: (nav, level) => nav.navigate("LessonList", { koreanLevel: LEVEL_KEY[level] }),
  openAllLevels: (nav) => nav.navigate("KoreanLevels"),
  startAt: (nav, level) => nav.navigate("LessonRunner", { slug: KO_PLACEMENT_FIRST_LESSON[level], levelPath: `ko/${LEVEL_KEY[level]}` }),
  alsoAt: (level) => ({
    label: `See the ${LEVEL_NAME[level]} lessons`,
    go: (nav) => nav.navigate("LessonList", { koreanLevel: LEVEL_KEY[level] }),
  }),
  recommendText: (r) =>
    r.masteredEverything
      ? "You passed every level, up to Mastery. Those lessons (literature and classical verse, the dialects, legal, medical and news Korean, humour and wordplay, translation and style) are there to polish the details."
      : r.recommendedLevel === "Hangul"
        ? "Everything in the course is written in Hangul, the Korean alphabet, so learning to read it comes first. It takes a few hours: every letter, how they stack into syllable blocks, how they sound, and typing Korean. Then Beginner follows straight on."
        : GAPS_TEXT,
  routerNote: (r, router) =>
    `The first ${router} questions checked your Hangul and covered every level; the rest focused on ${LEVEL_NAME[r.band[0]]} and ${LEVEL_NAME[r.band[1]]}.`,
  // Someone who can't read Hangul would only be guessing.
  skip: {
    text: "Can't read Hangul yet? Skip the test.",
    button: "Start with Hangul →",
    go: (nav) => nav.navigate("LessonRunner", { slug: KO_PLACEMENT_FIRST_LESSON.Hangul, levelPath: "ko/hangul" }),
  },
  intro: (total, router) =>
    `${total} questions, about 10 minutes. The first ${router} check that you can read Hangul and cover every level from Beginner to Mastery (TOPIK 1 to 6); the rest focus on the two levels closest to yours. Some questions are spoken, so turn your sound on, and some ask you to type Korean with your phone's Korean keyboard. Tap any Korean word in a question to hear it.`,
  progressKey: KO_PLACEMENT_PROGRESS_KEY,
  total: KO_PLACEMENT_TOTAL,
  routerQuestions: KO_ROUTER_QUESTIONS,
  next: nextKoPlacementQuestion,
  normalize: normalizeKoPlacementProgress,
  score: scoreKoPlacementTest,
  missed: koMissedQuestions,
  questionText: koPlacementQuestionText,
};

export default function KoreanPlacementTestScreen({ navigation }: Props) {
  return <CoursePlacementTest kit={KIT} navigation={navigation} />;
}
