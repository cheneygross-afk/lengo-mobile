import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { AppStackParamList } from "@/navigation/types";
import {
  FR_PLACEMENT_PROGRESS_KEY,
  FR_PLACEMENT_TOTAL,
  FR_ROUTER_QUESTIONS,
  frMissedQuestions,
  frPlacementQuestionText,
  nextFrPlacementQuestion,
  normalizeFrPlacementProgress,
  scoreFrPlacementTest,
  type FrPlacementLevel,
  type FrPlacementQuestion,
} from "@/lib/fr-placementTest";
import type { FrenchLevelKey } from "@/lib/lessons/french";
import { FRENCH_LANG } from "@/lib/speech";
import CoursePlacementTest, {
  GAPS_TEXT,
  STANDARD_LEVEL_KEY,
  STANDARD_LEVEL_NAME,
  STANDARD_SKIP_BUTTON,
  STANDARD_SKIP_TEXT,
  standardRouterNote,
  type PlacementKit,
} from "@/components/CoursePlacementTest";

type Props = NativeStackScreenProps<AppStackParamList, "FrenchPlacement">;

// The French placement test (the website's FrPlacementTestRunner), on the
// shared screen (components/CoursePlacementTest.tsx).
const KIT: PlacementKit<FrPlacementLevel, FrPlacementQuestion> = {
  title: "French placement test",
  lang: FRENCH_LANG,
  levelTag: "FR",
  pathPrefix: "fr",
  levelKey: STANDARD_LEVEL_KEY,
  levelName: STANDARD_LEVEL_NAME,
  openLevel: (nav, level) => nav.navigate("LessonList", { frenchLevel: STANDARD_LEVEL_KEY[level] as FrenchLevelKey }),
  openAllLevels: (nav) => nav.navigate("FrenchLevels"),
  recommendText: (r) =>
    r.masteredEverything
      ? "You passed every level, up to Mastery. Those lessons (legal, medical and business French, idioms, rhetoric and writing about ideas) are there to polish the details, and Colloquial French & Culture covers slang and everyday life in France."
      : GAPS_TEXT,
  routerNote: standardRouterNote(STANDARD_LEVEL_NAME),
  skip: { text: STANDARD_SKIP_TEXT, button: STANDARD_SKIP_BUTTON, go: (nav) => nav.navigate("LessonList", { frenchLevel: "a1" }) },
  intro: (total, router) =>
    `${total} questions, about 10 minutes. The first ${router} cover every level from beginner to mastery (DELF A1 to DALF C2); the rest focus on the two levels closest to yours. Some questions are spoken, so turn your sound on, and some ask you to type the French.`,
  progressKey: FR_PLACEMENT_PROGRESS_KEY,
  total: FR_PLACEMENT_TOTAL,
  routerQuestions: FR_ROUTER_QUESTIONS,
  next: nextFrPlacementQuestion,
  normalize: normalizeFrPlacementProgress,
  score: scoreFrPlacementTest,
  missed: frMissedQuestions,
  questionText: frPlacementQuestionText,
};

export default function FrenchPlacementTestScreen({ navigation }: Props) {
  return <CoursePlacementTest kit={KIT} navigation={navigation} />;
}
