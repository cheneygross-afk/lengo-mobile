import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { AppStackParamList } from "@/navigation/types";
import {
  PT_PLACEMENT_PROGRESS_KEY,
  PT_PLACEMENT_TOTAL,
  PT_ROUTER_QUESTIONS,
  ptMissedQuestions,
  ptPlacementQuestionText,
  nextPtPlacementQuestion,
  normalizePtPlacementProgress,
  scorePtPlacementTest,
  type PtPlacementLevel,
  type PtPlacementQuestion,
} from "@/lib/pt-placementTest";
import type { PortugueseLevelKey } from "@/lib/lessons/portuguese";
import { PORTUGUESE_LANG } from "@/lib/speech";
import CoursePlacementTest, {
  GAPS_TEXT,
  STANDARD_LEVEL_KEY,
  STANDARD_LEVEL_NAME,
  STANDARD_SKIP_BUTTON,
  STANDARD_SKIP_TEXT,
  standardRouterNote,
  type PlacementKit,
} from "@/components/CoursePlacementTest";

type Props = NativeStackScreenProps<AppStackParamList, "PortuguesePlacement">;

// The Portuguese placement test (the website's PtPlacementTestRunner), on the
// shared screen (components/CoursePlacementTest.tsx).
const KIT: PlacementKit<PtPlacementLevel, PtPlacementQuestion> = {
  title: "Portuguese placement test",
  lang: PORTUGUESE_LANG,
  levelTag: "PT",
  pathPrefix: "pt",
  levelKey: STANDARD_LEVEL_KEY,
  levelName: STANDARD_LEVEL_NAME,
  openLevel: (nav, level) => nav.navigate("LessonList", { portugueseLevel: STANDARD_LEVEL_KEY[level] as PortugueseLevelKey }),
  openAllLevels: (nav) => nav.navigate("PortugueseLevels"),
  recommendText: (r) =>
    r.masteredEverything
      ? "You passed every level, up to Mastery. Those lessons (legal, medical and economic Portuguese, proverbs and idioms, humour, literature and the way Portuguese varies across Brazil) are there to polish the details."
      : GAPS_TEXT,
  routerNote: standardRouterNote(STANDARD_LEVEL_NAME),
  skip: { text: STANDARD_SKIP_TEXT, button: STANDARD_SKIP_BUTTON, go: (nav) => nav.navigate("LessonList", { portugueseLevel: "a1" }) },
  intro: (total, router) =>
    `${total} questions, about 10 minutes. The first ${router} cover every level from beginner to mastery; the rest focus on the two levels closest to yours. Some questions are spoken, so turn your sound on, and some ask you to type the Portuguese. All of it is Brazilian Portuguese.`,
  progressKey: PT_PLACEMENT_PROGRESS_KEY,
  total: PT_PLACEMENT_TOTAL,
  routerQuestions: PT_ROUTER_QUESTIONS,
  next: nextPtPlacementQuestion,
  normalize: normalizePtPlacementProgress,
  score: scorePtPlacementTest,
  missed: ptMissedQuestions,
  questionText: ptPlacementQuestionText,
};

export default function PortuguesePlacementTestScreen({ navigation }: Props) {
  return <CoursePlacementTest kit={KIT} navigation={navigation} />;
}
