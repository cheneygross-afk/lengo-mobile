// One subject of Learn Spanish by topic (the website's /topics/<slug>):
// level tabs, words to know, a reading with questions, a short talk to
// listen to (text hidden until asked for), a writing task with AI
// feedback, and a chat with Luz on the subject (Talk tab, plan only).
import { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { ActivityIndicator, Image, Linking, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useAuth } from "@/lib/auth/AuthContext";
import type { AppStackParamList } from "@/navigation/types";
import TapText from "@/components/TapText";
import ExerciseBlock from "@/components/ExerciseBlock";
import { Write } from "@/components/SkillExercises";
import { toExercises } from "@/lib/stories/types";
import { readAloud, speechChunks, stopReadAloud, SPANISH_LANG } from "@/lib/speech";
import {
  cachedTopics,
  fetchTopics,
  loadTopicLevel,
  saveTopicLevel,
  TOPIC_GRADE_LEVEL,
  TOPIC_LEVELS,
  TOPIC_LEVEL_LABEL,
  TOPIC_LEVEL_NOTE,
  type Topic,
  type TopicLevel,
  type TopicPack,
} from "@/lib/topics/api";
import { card, colors, fonts, levelColor } from "@/ui/theme";

const AVATAR = require("../../assets/talk/luz-avatar.webp");

type Props = NativeStackScreenProps<AppStackParamList, "Topic">;

export default function TopicScreen({ route, navigation }: Props) {
  // Deep End for Schools: no Talk with Luz for a school student.
  const { schoolStudent } = useAuth();
  const { slug } = route.params;
  const [topic, setTopic] = useState<Topic | null>(cachedTopics()?.find((t) => t.slug === slug) ?? null);
  const [missing, setMissing] = useState(false);
  const [level, setLevel] = useState<TopicLevel>("beginner");
  const [attempt, setAttempt] = useState(0);
  const [written, setWritten] = useState(false);

  useEffect(() => {
    void loadTopicLevel().then(setLevel);
    if (topic) return;
    fetchTopics().then(
      (all) => {
        const t = all.find((x) => x.slug === slug);
        if (t) setTopic(t);
        else setMissing(true);
      },
      () => setMissing(true),
    );
  }, [slug, topic]);
  useEffect(() => () => stopReadAloud(), []);
  useLayoutEffect(() => {
    navigation.setOptions({ title: topic?.name ?? "" });
  }, [navigation, topic]);

  const p = topic?.levels[level];
  const readQs = useMemo(() => (p ? toExercises(p.read.questions) : []), [p]);
  const listenQs = useMemo(() => (p ? toExercises(p.listen.questions) : []), [p]);

  if (!topic || !p) {
    return <View style={[s.container, s.center]}>{missing ? <Text style={s.note}>This topic isn't available. Go back and pick another.</Text> : <ActivityIndicator />}</View>;
  }

  function pick(l: TopicLevel) {
    stopReadAloud();
    setLevel(l);
    setWritten(false);
    setAttempt((n) => n + 1);
    saveTopicLevel(l);
  }
  const es = level !== "beginner";

  return (
    <ScrollView style={s.container} contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
      <View style={s.header}>
        <Text style={s.bigEmoji}>{topic.emoji}</Text>
        <View style={{ flex: 1 }}>
          <Text style={s.title}>{topic.name}</Text>
          <Text style={s.titleEs}>{topic.nameEs}</Text>
        </View>
      </View>

      <View style={s.tabs}>
        {TOPIC_LEVELS.map((l, i) => (
          <Pressable accessibilityLabel={`${TOPIC_LEVEL_LABEL[l]}`} key={l} accessibilityRole="tab" accessibilityState={{ selected: l === level }} onPress={() => pick(l)} style={[s.tab, l === level && s.tabOn]}>
            <View style={[s.dot, { backgroundColor: levelColor(i * 2) }]} />
            <Text style={[s.tabText, l === level && s.tabTextOn]}>{TOPIC_LEVEL_LABEL[l]}</Text>
          </Pressable>
        ))}
      </View>
      <Text style={s.note}>{TOPIC_LEVEL_NOTE[level]}</Text>

      <Text style={s.section}>{es ? "Palabras clave" : "Words to know"}</Text>
      <View style={s.words}>
        {p.words.map((w) => (
          <View key={w.es} style={s.word}>
            <TapText text={w.es} lang={SPANISH_LANG} mode="target" style={s.wordEs} />
            <Text style={s.wordEn}>{w.en}</Text>
          </View>
        ))}
      </View>

      <Text style={s.section}>📖 {es ? "Lee" : "Read"}</Text>
      <View style={s.card}>
        <TapText text={p.read.title} lang={SPANISH_LANG} mode="target" style={s.readTitle} />
        {p.read.paragraphs.map((para, i) => (
          <View key={`${level}-r${i}`} style={s.para}>
            <TapText text={para} lang={SPANISH_LANG} mode="target" style={s.body} />
          </View>
        ))}
      </View>
      <View style={s.questions} key={`rq-${level}`}>
        {readQs.map((ex, i) => (
          <ExerciseBlock key={i} exercise={ex} index={i} lang={SPANISH_LANG} />
        ))}
      </View>

      <Text style={s.section}>🎧 {es ? "Escucha" : "Listen"}</Text>
      <Listening key={`l-${level}`} pack={p.listen} es={es} />
      <View style={s.questions} key={`lq-${level}`}>
        {listenQs.map((ex, i) => (
          <ExerciseBlock key={i} exercise={ex} index={i} lang={SPANISH_LANG} />
        ))}
      </View>

      <Text style={s.section}>✍️ {es ? "Escribe" : "Write"}</Text>
      <View style={s.card}>
        <Text style={s.prompt}>{p.write.prompt}</Text>
        <Write
          key={`w-${level}-${attempt}`}
          exercise={{ type: "write", explanation: "", ...p.write }}
          lang={SPANISH_LANG}
          level={TOPIC_GRADE_LEVEL[level]}
          checked={written}
          submit={() => setWritten(true)}
        />
        {written && (
          <Pressable accessibilityLabel={`${es ? "Escribir otra versión" : "Write it again"}`}
            accessibilityRole="button"
            style={s.again}
            onPress={() => {
              setWritten(false);
              setAttempt((n) => n + 1);
            }}
          >
            <Text style={s.againText}>{es ? "Escribir otra versión" : "Write it again"}</Text>
          </Pressable>
        )}
      </View>

      {!schoolStudent && (<>
      <Text style={s.section}>💬 {es ? "Habla con Luz" : "Talk with Luz"}</Text>
      <View style={s.card}>
        <View style={s.luzRow}>
          <Image source={AVATAR} style={s.avatar} />
          <View style={s.bubble}>
            <TapText text={p.talk.opener} lang={SPANISH_LANG} mode="target" style={s.bubbleText} />
          </View>
        </View>
        <Pressable accessibilityLabel="Start chatting" accessibilityRole="button" style={s.talkBtn} onPress={() => navigation.navigate("Talk", { topic: topic.slug })}>
          <Text style={s.talkBtnText}>Start chatting</Text>
        </Pressable>
        <Text style={s.small}>Chat with Luz, your AI conversation partner, about {topic.name.toLowerCase()}. Included with the Spanish plan.</Text>
      </View>
      </>)}

      {topic.more.length > 0 && (
        <>
          <Text style={s.section}>Keep going</Text>
          {topic.more.map((m) => (
            <Pressable accessibilityLabel={`🔗 ${m.label}, free, ${m.licence}`} key={m.url} accessibilityRole="link" onPress={() => Linking.openURL(m.url)} style={s.moreRow}>
              <Text style={s.moreText}>🔗 {m.label}</Text>
              <Text style={s.small}>free, {m.licence}</Text>
            </Pressable>
          ))}
        </>
      )}
    </ScrollView>
  );
}

function Listening({ pack, es }: { pack: TopicPack["listen"]; es: boolean }) {
  const [playing, setPlaying] = useState(false);
  const [show, setShow] = useState(false);
  useEffect(() => () => stopReadAloud(), []);
  function toggle() {
    if (playing) {
      stopReadAloud();
      setPlaying(false);
      return;
    }
    setPlaying(true);
    readAloud(pack.paragraphs.flatMap(speechChunks), SPANISH_LANG, (i) => {
      if (i === null) setPlaying(false);
    });
  }
  return (
    <View style={s.card}>
      <Text style={s.small}>
        {es ? `Escucha a ${pack.speaker}. El texto está oculto hasta que lo quieras ver.` : `Listen to ${pack.speaker} first, then answer. The text stays hidden until you want it.`}
      </Text>
      <Text style={s.listenTitle}>{pack.title}</Text>
      <View style={s.row}>
        <Pressable accessibilityLabel={`${playing ? "Stop" : es ? "Escuchar" : "Play"}`} accessibilityRole="button" style={s.play} onPress={toggle}>
          <Text style={s.playText}>{playing ? "■ Stop" : es ? "▶ Escuchar" : "▶ Play"}</Text>
        </Pressable>
        <Pressable accessibilityLabel={`${show ? (es ? "Ocultar el texto" : "Hide the text") : es ? "Mostrar el texto" : "Show the text"}`} accessibilityRole="button" style={s.ghost} onPress={() => setShow((v) => !v)}>
          <Text style={s.ghostText}>{show ? (es ? "Ocultar el texto" : "Hide the text") : es ? "Mostrar el texto" : "Show the text"}</Text>
        </Pressable>
      </View>
      {show &&
        pack.paragraphs.map((para, i) => (
          <View key={i} style={s.para}>
            <TapText text={para} lang={SPANISH_LANG} mode="target" style={s.body} />
          </View>
        ))}
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, paddingBottom: 56 },
  center: { alignItems: "center", justifyContent: "center", padding: 24 },
  header: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 14 },
  bigEmoji: { fontSize: 40 },
  title: { fontFamily: fonts.display, fontSize: 24, color: colors.ink },
  titleEs: { fontSize: 14, color: colors.inkMuted },
  tabs: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  tab: { flexDirection: "row", alignItems: "center", gap: 6, borderWidth: 1, borderColor: "#2A151333", borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7 },
  tabOn: { backgroundColor: colors.ink, borderColor: colors.ink },
  dot: { width: 9, height: 9, borderRadius: 5 },
  tabText: { fontSize: 14, fontWeight: "600", color: colors.inkSoft },
  tabTextOn: { color: "#fff" },
  note: { fontSize: 13, color: colors.inkMuted, marginTop: 8 },
  section: { fontSize: 13, fontWeight: "700", letterSpacing: 0.6, textTransform: "uppercase", color: colors.inkMuted, marginTop: 26, marginBottom: 10 },
  words: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", rowGap: 8 },
  word: { width: "48.5%", backgroundColor: "#fff", borderRadius: 12, borderWidth: 1, borderColor: colors.border, padding: 10 },
  wordEs: { fontWeight: "700", fontSize: 15, color: colors.ink },
  wordEn: { fontSize: 13, color: colors.inkMuted, marginTop: 2 },
  card: { ...card, padding: 16 },
  readTitle: { fontFamily: fonts.display, fontSize: 20, color: colors.ink, marginBottom: 6 },
  para: { marginTop: 10 },
  body: { fontSize: 17, lineHeight: 26, color: colors.ink },
  questions: { marginTop: 12, gap: 12 },
  listenTitle: { fontFamily: fonts.display, fontSize: 18, color: colors.ink, marginTop: 6 },
  row: { flexDirection: "row", gap: 10, marginTop: 12, flexWrap: "wrap" },
  play: { backgroundColor: colors.sea, borderRadius: 999, paddingHorizontal: 18, paddingVertical: 10 },
  playText: { color: "#fff", fontWeight: "700" },
  ghost: { borderWidth: 1, borderColor: "#2A151333", borderRadius: 999, paddingHorizontal: 16, paddingVertical: 10 },
  ghostText: { color: colors.inkSoft, fontWeight: "600" },
  prompt: { fontSize: 16, fontWeight: "600", color: colors.ink, marginBottom: 10, lineHeight: 22 },
  again: { alignSelf: "flex-start", marginTop: 12, borderWidth: 1, borderColor: "#2A151340", borderRadius: 999, paddingHorizontal: 14, paddingVertical: 7 },
  againText: { color: colors.ink, fontSize: 14 },
  luzRow: { flexDirection: "row", gap: 10, alignItems: "flex-end" },
  avatar: { width: 44, height: 44, borderRadius: 22 },
  bubble: { flex: 1, backgroundColor: colors.seaSoft, borderRadius: 16, borderBottomLeftRadius: 4, padding: 12 },
  bubbleText: { fontSize: 16, lineHeight: 22, color: colors.ink },
  talkBtn: { backgroundColor: colors.saffron, borderRadius: 999, paddingVertical: 12, alignItems: "center", marginTop: 14 },
  talkBtnText: { fontWeight: "700", color: colors.ink, fontSize: 15 },
  small: { fontSize: 12, color: colors.inkMuted, marginTop: 6, lineHeight: 17 },
  moreRow: { paddingVertical: 6 },
  moreText: { fontSize: 15, color: colors.ink, textDecorationLine: "underline" },
});
