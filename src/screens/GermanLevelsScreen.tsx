import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { AppStackParamList } from "@/navigation/types";
import { GERMAN_LEVELS, loadGermanLevel, nextGermanLesson, type GermanLevelKey } from "@/lib/lessons/german";
import { GERMAN_LANG } from "@/lib/speech";
import CourseLevelsList, { type LevelsKit } from "@/components/CourseLevelsList";

type Props = NativeStackScreenProps<AppStackParamList, "GermanLevels">;

// The German course's level picker, on the shared screen
// (components/CourseLevelsList.tsx); levels load on demand (lessons/german.ts).
const KIT: LevelsKit<GermanLevelKey> = {
  course: "de",
  levels: GERMAN_LEVELS,
  loadLevel: loadGermanLevel,
  nextLesson: nextGermanLesson,
  subtitle: "Bite-sized, self-paced lessons organized by level, from Goethe-Zertifikat A1 to C2.",
  openLevel: (nav, key) => nav.navigate("LessonList", { germanLevel: key }),
  descriptionLang: GERMAN_LANG,
};

export default function GermanLevelsScreen({ navigation }: Props) {
  return <CourseLevelsList kit={KIT} navigation={navigation} />;
}
