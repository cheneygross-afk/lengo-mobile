import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { AppStackParamList } from "@/navigation/types";
import { PORTUGUESE_LEVELS, loadPortugueseLevel, nextPortugueseLesson, type PortugueseLevelKey } from "@/lib/lessons/portuguese";
import { PORTUGUESE_LANG } from "@/lib/speech";
import CourseLevelsList, { type LevelsKit } from "@/components/CourseLevelsList";

type Props = NativeStackScreenProps<AppStackParamList, "PortugueseLevels">;

// The Portuguese course's level picker, on the shared screen
// (components/CourseLevelsList.tsx); levels load on demand (lessons/portuguese.ts).
const KIT: LevelsKit<PortugueseLevelKey> = {
  course: "pt",
  levels: PORTUGUESE_LEVELS,
  loadLevel: loadPortugueseLevel,
  nextLesson: nextPortugueseLesson,
  subtitle: "Bite-sized, self-paced Brazilian Portuguese lessons organized by level, from your first Oi to the Mastery level.",
  openLevel: (nav, key) => nav.navigate("LessonList", { portugueseLevel: key }),
  descriptionLang: PORTUGUESE_LANG,
};

export default function PortugueseLevelsScreen({ navigation }: Props) {
  return <CourseLevelsList kit={KIT} navigation={navigation} />;
}
