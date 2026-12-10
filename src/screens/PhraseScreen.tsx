// Phrase of the day screen: today's phrase, the dialect picker and the past
// week's phrases (src/components/PhraseOfTheDay.tsx). Opened from the card
// on Home ("Earlier phrases").
import { ScrollView, StyleSheet } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { AppStackParamList } from "@/navigation/types";
import PhraseOfTheDay from "@/components/PhraseOfTheDay";
import { colors } from "@/ui/theme";

export default function PhraseScreen({ route }: NativeStackScreenProps<AppStackParamList, "Phrase">) {
  return (
    <ScrollView style={s.scroll} contentContainerStyle={s.container}>
      <PhraseOfTheDay course={route.params?.course ?? "es"} showEarlier />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: colors.background },
  container: { padding: 20, paddingBottom: 48 },
});
