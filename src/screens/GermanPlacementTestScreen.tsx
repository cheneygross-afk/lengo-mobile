import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { AppStackParamList } from "@/navigation/types";
import {
  DE_PLACEMENT_PROGRESS_KEY,
  DE_PLACEMENT_TOTAL,
  DE_ROUTER_QUESTIONS,
  deMissedQuestions,
  dePlacementQuestionText,
  nextDePlacementQuestion,
  normalizeDePlacementProgress,
  scoreDePlacementTest,
  type DePlacementLevel,
  type DePlacementQuestion,
} from "@/lib/de-placementTest";
import type { GermanLevelKey } from "@/lib/lessons/german";
import { GERMAN_LANG } from "@/lib/speech";
import CoursePlacementTest, {
  GAPS_TEXT,
  STANDARD_LEVEL_KEY,
  STANDARD_LEVEL_NAME,
  STANDARD_SKIP_BUTTON,
  STANDARD_SKIP_TEXT,
  standardRouterNote,
  type PlacementKit,
} from "@/components/CoursePlacementTest";

type Props = NativeStackScreenProps<AppStackParamList, "GermanPlacement">;

// The German placement test (the website's DePlacementTestRunner), on the
// shared screen (components/CoursePlacementTest.tsx).
const KIT: PlacementKit<DePlacementLevel, DePlacementQuestion> = {
  title: "German placement test",
  lang: GERMAN_LANG,
  levelTag: "DE",
  pathPrefix: "de",
  levelKey: STANDARD_LEVEL_KEY,
  levelName: STANDARD_LEVEL_NAME,
  openLevel: (nav, level) => nav.navigate("LessonList", { germanLevel: STANDARD_LEVEL_KEY[level] as GermanLevelKey }),
  openAllLevels: (nav) => nav.navigate("GermanLevels"),
  recommendText: (r) =>
    r.masteredEverything
      ? "You passed every level, up to Mastery. Those lessons (legal, medical and business German, idioms, rhetoric and writing about ideas) are there to polish the details, and Colloquial German & Culture covers slang and everyday life in Germany."
      : GAPS_TEXT,
  routerNote: standardRouterNote(STANDARD_LEVEL_NAME),
  skip: { text: STANDARD_SKIP_TEXT, button: STANDARD_SKIP_BUTTON, go: (nav) => nav.navigate("LessonList", { germanLevel: "a1" }) },
  intro: (total, router) =>
    `${total} questions, about 10 minutes. The first ${router} cover every level from beginner to mastery (Goethe-Zertifikat A1 to C2); the rest focus on the two levels closest to yours. Some questions are spoken, so turn your sound on, and some ask you to type the German.`,
  progressKey: DE_PLACEMENT_PROGRESS_KEY,
  total: DE_PLACEMENT_TOTAL,
  routerQuestions: DE_ROUTER_QUESTIONS,
  next: nextDePlacementQuestion,
  normalize: normalizeDePlacementProgress,
  score: scoreDePlacementTest,
  missed: deMissedQuestions,
  questionText: dePlacementQuestionText,
};

export default function GermanPlacementTestScreen({ navigation }: Props) {
  return <CoursePlacementTest kit={KIT} navigation={navigation} />;
}
