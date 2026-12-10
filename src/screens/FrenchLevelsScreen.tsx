import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { AppStackParamList } from "@/navigation/types";
import { FRENCH_LEVELS, loadFrenchLevel, nextFrenchLesson, type FrenchLevelKey } from "@/lib/lessons/french";
import CourseLevelsList, { type LevelsKit } from "@/components/CourseLevelsList";

type Props = NativeStackScreenProps<AppStackParamList, "FrenchLevels">;

// The French course's level picker, on the shared screen
// (components/CourseLevelsList.tsx); levels load on demand (lessons/french.ts).
const KIT: LevelsKit<FrenchLevelKey> = {
  course: "fr",
  levels: FRENCH_LEVELS,
  loadLevel: loadFrenchLevel,
  nextLesson: nextFrenchLesson,
  subtitle: "Bite-sized, self-paced lessons organized by level, from DELF A1 to DALF C2.",
  openLevel: (nav, key) => nav.navigate("LessonList", { frenchLevel: key }),
};

export default function FrenchLevelsScreen({ navigation }: Props) {
  return <CourseLevelsList kit={KIT} navigation={navigation} />;
}
