import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { AppStackParamList } from "@/navigation/types";
import {
  IT_PLACEMENT_PROGRESS_KEY,
  IT_PLACEMENT_TOTAL,
  IT_ROUTER_QUESTIONS,
  itMissedQuestions,
  itPlacementQuestionText,
  nextItPlacementQuestion,
  normalizeItPlacementProgress,
  scoreItPlacementTest,
  type ItPlacementLevel,
  type ItPlacementQuestion,
} from "@/lib/it-placementTest";
import type { ItalianLevelKey } from "@/lib/lessons/italian";
import { ITALIAN_LANG } from "@/lib/speech";
import { loadItLessons } from "@/lib/it-tools/data";
import { isRetiredToolLevel } from "@/lib/lessons/retiredLevels";
import CoursePlacementTest, {
  GAPS_TEXT,
  STANDARD_LEVEL_KEY,
  STANDARD_LEVEL_NAME,
  STANDARD_SKIP_BUTTON,
  STANDARD_SKIP_TEXT,
  standardRouterNote,
  type PlacementKit,
} from "@/components/CoursePlacementTest";

type Props = NativeStackScreenProps<AppStackParamList, "ItalianPlacement">;

// The Italian placement test (the website's ItPlacementTestRunner), on the
// shared screen (components/CoursePlacementTest.tsx).
const KIT: PlacementKit<ItPlacementLevel, ItPlacementQuestion> = {
  title: "Italian placement test",
  lang: ITALIAN_LANG,
  levelTag: "IT",
  pathPrefix: "it",
  levelKey: STANDARD_LEVEL_KEY,
  levelName: STANDARD_LEVEL_NAME,
  openLevel: (nav, level) => nav.navigate("LessonList", { italianLevel: STANDARD_LEVEL_KEY[level] as ItalianLevelKey }),
  openAllLevels: (nav) => nav.navigate("ItalianLevels"),
  recommendText: (r) =>
    r.masteredEverything
      ? "You passed every level, up to Mastery. Those lessons (Dante, Petrarca and Boccaccio, dialects, legal, medical and financial Italian, irony, slang and fine shades of meaning) are there to polish the details."
      : GAPS_TEXT,
  routerNote: standardRouterNote(STANDARD_LEVEL_NAME),
  skip: { text: STANDARD_SKIP_TEXT, button: STANDARD_SKIP_BUTTON, go: (nav) => nav.navigate("LessonList", { italianLevel: "a1" }) },
  intro: (total, router) =>
    `${total} questions, about 10 minutes. The first ${router} cover every level from beginner to mastery, lined up with the CILS exams; the rest focus on the two levels closest to yours. Some questions are spoken, so turn your sound on, and some ask you to type the Italian. The test is optional: you can start at any level without it.`,
  // Lessons are still being written: a missed question whose lesson isn't
  // there yet links to its level (src/lib/it-tools/data/lessons.json).
  loadLessonSlugs: async () => new Set((await loadItLessons()).filter((r) => !isRetiredToolLevel("it", r[2])).map((r) => r[0])),
  progressKey: IT_PLACEMENT_PROGRESS_KEY,
  total: IT_PLACEMENT_TOTAL,
  routerQuestions: IT_ROUTER_QUESTIONS,
  next: nextItPlacementQuestion,
  normalize: normalizeItPlacementProgress,
  score: scoreItPlacementTest,
  missed: itMissedQuestions,
  questionText: itPlacementQuestionText,
};

export default function ItalianPlacementTestScreen({ navigation }: Props) {
  return <CoursePlacementTest kit={KIT} navigation={navigation} />;
}
