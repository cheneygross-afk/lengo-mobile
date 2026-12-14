// Learn Spanish by topic (the website's /topics): the subjects as an
// aligned two-column grid, then books, news and writing practice, which
// live here instead of on Home. Subjects download from the website
// (lib/topics/api.ts), so new ones arrive without an app update.
import { useEffect, useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { AppStackParamList } from "@/navigation/types";
import { cachedTopics, fetchTopics, type Topic } from "@/lib/topics/api";
import { card, colors, fonts } from "@/ui/theme";

type Props = NativeStackScreenProps<AppStackParamList, "Topics">;

const TINT = "#FFF6E8";

export default function TopicsScreen({ navigation }: Props) {
  const [topics, setTopics] = useState<Topic[] | null>(cachedTopics());
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    fetchTopics().then(setTopics, () => setFailed(true));
  }, []);

  const more = [
    { emoji: "📚", title: "Books by level", body: "Free short stories and book picks.", go: () => navigation.navigate("ReadingLevels") },
    { emoji: "📰", title: "News", body: "Real news at your level.", go: () => navigation.navigate("NewsList") },
    { emoji: "✍️", title: "Writing practice", body: "Open writing tasks with feedback.", go: () => navigation.navigate("Writing", { lang: "es" }) },
  ];

  return (
    <ScrollView style={s.container} contentContainerStyle={s.content}>
      <Text style={s.intro}>Pick a subject. Read, listen, write and talk about it in Spanish, at your level.</Text>
      {!topics ? (
        <View style={s.center}>
          {failed ? <Text style={s.note}>Couldn't load the topics. Check your connection and try again.</Text> : <ActivityIndicator />}
        </View>
      ) : (
        <View style={s.grid}>
          {topics.map((t) => (
            <Pressable
              key={t.slug}
              accessibilityRole="button"
              accessibilityLabel={t.name}
              style={({ pressed }) => [s.tile, pressed && s.pressed]}
              onPress={() => navigation.navigate("Topic", { slug: t.slug })}
            >
              <Text style={s.emoji}>{t.emoji}</Text>
              <Text style={s.name}>{t.name}</Text>
              <Text style={s.nameEs}>{t.nameEs}</Text>
              <Text style={s.blurb} numberOfLines={3}>
                {t.blurb}
              </Text>
            </Pressable>
          ))}
        </View>
      )}

      <Text style={s.section}>More reading and writing</Text>
      <View style={s.grid}>
        {more.map((m) => (
          <Pressable accessibilityLabel={`${m.emoji}, ${m.title}, ${m.body}`} key={m.title} accessibilityRole="button" style={({ pressed }) => [s.tile, s.tileSmall, pressed && s.pressed]} onPress={m.go}>
            <Text style={s.emoji}>{m.emoji}</Text>
            <Text style={s.name}>{m.title}</Text>
            <Text style={s.blurb}>{m.body}</Text>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, paddingBottom: 48 },
  intro: { fontSize: 16, color: colors.inkSoft, marginBottom: 16, lineHeight: 22 },
  center: { paddingVertical: 40, alignItems: "center" },
  note: { color: colors.inkSoft, textAlign: "center" },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", rowGap: 12 },
  tile: { ...card, backgroundColor: TINT, width: "48.5%", padding: 14, minHeight: 168 },
  tileSmall: { minHeight: 0 },
  pressed: { opacity: 0.85 },
  emoji: { fontSize: 28, marginBottom: 6 },
  name: { fontFamily: fonts.display, fontSize: 17, color: colors.ink },
  nameEs: { fontSize: 13, color: colors.inkMuted, marginTop: 1 },
  blurb: { fontSize: 13, color: colors.inkSoft, marginTop: 6, lineHeight: 18 },
  section: { fontSize: 13, fontWeight: "700", letterSpacing: 0.6, textTransform: "uppercase", color: colors.inkMuted, marginTop: 28, marginBottom: 10 },
});
