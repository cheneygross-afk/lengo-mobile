// Talk with Luz: chat in Spanish with the AI conversation partner, like the
// website's /talk (lengo src/components/talk/TalkChat.tsx). Luz's English
// translation starts hidden; a slip in the learner's message gets a fix in
// the green feedback box under it. Replies are read aloud (switchable).
// The chat is kept on the phone, one per level (and per subject when it
// was opened from a Learn by topic screen: params.topic). Plan-only (PlanLock).
import TabBar from "@/ui/TabBar";
import { trackEvent } from "@/lib/analytics";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { AppStackParamList } from "@/navigation/types";
import { useAuth, planCovers } from "@/lib/auth/AuthContext";
import PlanLock from "@/components/PlanLock";
import { speak, stopAllAudio, SPANISH_LANG } from "@/lib/speech";
import { listeningAvailable, startListening, type Listening } from "@/lib/listen";
import { getSpanishVariety, spanishListenLang } from "@/lib/spanishVariety";
import { readJSON, writeJSON } from "@/lib/storage/asyncStore";
import { askLuz, isTalkLevel, MAX_LEARNER_CHARS, OPENERS, PARTNER_NAME, TALK_LEVELS, type TalkLevel, type TalkReply } from "@/lib/talk";
import { card, colors, fonts } from "@/ui/theme";
import { cachedTopics, fetchTopics, topicLevelForTalk, type Topic } from "@/lib/topics/api";

const AVATAR = require("../../assets/talk/luz-avatar.webp");

type Msg = { role: "partner"; reply: TalkReply } | { role: "learner"; text: string; correction?: TalkReply["correction"] };
type Props = NativeStackScreenProps<AppStackParamList, "Talk">;

const STORE = "deepend-talk-v1";
const PREFS = "deepend-talk-prefs";

export default function TalkScreen(props: Props) {
  const { lessonsCourses, schoolStudent } = useAuth();
  // Deep End for Schools: school students don't chat with an AI partner
  // (the website answers 403 for them too).
  if (schoolStudent) {
    return (
      <View style={{ flex: 1 }}>
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center", padding: 28, backgroundColor: colors.background }}>
          <Text style={{ fontSize: 16, lineHeight: 23, color: colors.ink, textAlign: "center" }}>
            Talk with {PARTNER_NAME} isn't part of school accounts.
          </Text>
        </View>
        <TabBar active="talk" />
      </View>
    );
  }
  return (
    <View style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        {planCovers(lessonsCourses, "es") ? <TalkChat {...props} /> : <PlanLock course="es" kind="tool" title={`Talk with ${PARTNER_NAME}`} />}
      </View>
      <TabBar active="talk" />
    </View>
  );
}

/** Luz's first message: the subject's opener when the chat is on a topic. */
function opener(lv: TalkLevel, topic: Topic | null): TalkReply {
  if (!topic) return OPENERS[lv];
  const t = topic.levels[topicLevelForTalk(lv)].talk;
  return { reply: t.opener, translation: t.translation, correction: null };
}
const storeKey = (lv: TalkLevel, topic: Topic | null) => (topic ? `${topic.slug}:${lv}` : lv);

function TalkChat({ navigation, route }: Props) {
  const topicSlug = route.params?.topic;
  const [topic, setTopic] = useState<Topic | null>(null);
  const [level, setLevel] = useState<TalkLevel>("beginner");
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "partner", reply: OPENERS.beginner }]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [voiceOn, setVoiceOn] = useState(true);
  const [shown, setShown] = useState<Set<number>>(new Set());
  // Talking out loud (store builds with speech recognition): what's heard
  // goes into the box, so the learner can check it before sending.
  const [canListen] = useState(listeningAvailable);
  const [listening, setListening] = useState(false);
  const listenRef = useRef<Listening | null>(null);
  useEffect(() => () => listenRef.current?.stop(), []);
  async function toggleListening() {
    if (listening) {
      listenRef.current?.stop();
      return;
    }
    stopAllAudio();
    setError(null);
    setListening(true);
    listenRef.current = await startListening(
      // The learner's Spanish (Settings): Spain or Latin America.
      spanishListenLang(getSpanishVariety()),
      (text) => setDraft(text.slice(0, MAX_LEARNER_CHARS)),
      (err) => {
        listenRef.current = null;
        setListening(false);
        if (err) setError(err);
      }
    );
  }
  const scrollRef = useRef<ScrollView>(null);

  useLayoutEffect(() => {
    navigation.setOptions({ title: `Talk with ${PARTNER_NAME}` });
  }, [navigation]);

  useEffect(() => {
    void (async () => {
      let t: Topic | null = null;
      if (topicSlug) {
        const list = cachedTopics() ?? (await fetchTopics().catch(() => [] as Topic[]));
        t = list.find((x) => x.slug === topicSlug) ?? null;
      }
      const prefs = await readJSON<{ level?: string; voice?: boolean }>(PREFS, {});
      const lv = isTalkLevel(prefs.level) ? prefs.level : "beginner";
      const all = await readJSON<Record<string, Msg[]>>(STORE, {});
      const key = storeKey(lv, t);
      setTopic(t);
      setLevel(lv);
      setShown(new Set());
      setError(null);
      setVoiceOn(prefs.voice !== false);
      setMsgs(Array.isArray(all[key]) && all[key].length ? all[key] : [{ role: "partner", reply: opener(lv, t) }]);
    })();
    return () => stopAllAudio();
  }, [topicSlug]);

  async function save(lv: TalkLevel, list: Msg[]) {
    const all = await readJSON<Record<string, Msg[]>>(STORE, {});
    all[storeKey(lv, topic)] = list.slice(-60);
    await writeJSON(STORE, all);
  }

  async function pickLevel(lv: TalkLevel) {
    if (lv === level || busy) return;
    stopAllAudio();
    setLevel(lv);
    setShown(new Set());
    setError(null);
    void writeJSON(PREFS, { level: lv, voice: voiceOn });
    const all = await readJSON<Record<string, Msg[]>>(STORE, {});
    const key = storeKey(lv, topic);
    setMsgs(Array.isArray(all[key]) && all[key].length ? all[key] : [{ role: "partner", reply: opener(lv, topic) }]);
  }

  function restart() {
    if (busy) return;
    stopAllAudio();
    const fresh: Msg[] = [{ role: "partner", reply: opener(level, topic) }];
    setMsgs(fresh);
    setShown(new Set());
    setError(null);
    void save(level, fresh);
  }

  function toggleVoice() {
    const next = !voiceOn;
    setVoiceOn(next);
    void writeJSON(PREFS, { level, voice: next });
    if (!next) stopAllAudio();
  }

  async function send() {
    const text = draft.trim().slice(0, MAX_LEARNER_CHARS);
    if (!text || busy) return;
    setError(null);
    setDraft("");
    const before = msgs;
    const withLearner: Msg[] = [...msgs, { role: "learner", text }];
    setMsgs(withLearner);
    setBusy(true);
    const turns = withLearner.map((m) => (m.role === "partner" ? { role: "partner" as const, text: m.reply.reply } : { role: "learner" as const, text: m.text }));
    const r = await askLuz(level, turns, topic?.slug);
    setBusy(false);
    trackEvent("talk_message", { level, turn: withLearner.length, ok: r.ok, error: r.ok ? null : r.error });
    if (!r.ok) {
      setMsgs(before);
      setDraft(text);
      setError(
        r.error === "limit"
          ? `That's all the chatting for today. ${PARTNER_NAME} will be back tomorrow.`
          : r.error === "offline"
            ? `${PARTNER_NAME} couldn't answer just now. Please check your connection and try again.`
            : `${PARTNER_NAME} couldn't answer just now. Please try again.`,
      );
      return;
    }
    const next: Msg[] = [...before, { role: "learner", text, correction: r.reply.correction }, { role: "partner", reply: r.reply }];
    setMsgs(next);
    void save(level, next);
    if (voiceOn) speak(r.reply.reply, SPANISH_LANG);
  }

  return (
    <KeyboardAvoidingView style={s.flex} behavior={Platform.OS === "ios" ? "padding" : undefined} keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}>
      <ScrollView
        ref={scrollRef}
        style={s.scroll}
        contentContainerStyle={s.content}
        keyboardShouldPersistTaps="handled"
        onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
      >
        <View style={s.hero}>
          <Image source={AVATAR} style={s.heroAvatar} accessibilityIgnoresInvertColors />
          <View style={s.flex}>
            <Text style={s.heroTitle}>Talk with {PARTNER_NAME}</Text>
            <Text style={s.heroBody}>Chat in Spanish about anything. She fixes your mistakes as you go.</Text>
          </View>
        </View>

        {topic && (
          <View style={s.topicBar}>
            <Text style={s.topicText}>
              {topic.emoji} {"Today's subject: "}{topic.name}
            </Text>
            <Pressable accessibilityLabel="Talk about anything" accessibilityRole="button" hitSlop={8} onPress={() => navigation.setParams({ topic: undefined })}>
              <Text style={s.action}>Talk about anything</Text>
            </Pressable>
          </View>
        )}

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.levels}>
          {TALK_LEVELS.map((l) => (
            <Pressable accessibilityLabel={`${l.name}`}
              key={l.id}
              onPress={() => void pickLevel(l.id)}
              style={[s.chip, l.id === level && s.chipOn]}
              accessibilityRole="radio"
              accessibilityState={{ checked: l.id === level }}
            >
              <Text style={[s.chipText, l.id === level && s.chipTextOn]}>{l.name}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={s.chat}>
          {msgs.map((m, i) =>
            m.role === "partner" ? (
              <View key={i} style={s.partnerRow}>
                <Image source={AVATAR} style={s.avatar} />
                <View style={s.partnerCol}>
                  <View style={s.partnerBubble}>
                    <Text style={s.bubbleText}>{m.reply.reply}</Text>
                  </View>
                  <View style={s.actions}>
                    <Pressable accessibilityLabel="Listen" accessibilityRole="button" onPress={() => speak(m.reply.reply, SPANISH_LANG)} hitSlop={8}>
                      <Text style={s.action}>▶ Listen</Text>
                    </Pressable>
                    <Pressable accessibilityLabel={`${shown.has(i) ? "Hide English" : "Show English"}`} accessibilityRole="button"
                      hitSlop={8}
                      onPress={() =>
                        setShown((prev) => {
                          const n = new Set(prev);
                          if (n.has(i)) n.delete(i);
                          else n.add(i);
                          return n;
                        })
                      }
                    >
                      <Text style={s.action}>{shown.has(i) ? "Hide English" : "Show English"}</Text>
                    </Pressable>
                  </View>
                  {shown.has(i) && <Text style={s.translation}>{m.reply.translation}</Text>}
                </View>
              </View>
            ) : (
              <View key={i} style={s.learnerRow}>
                <View style={s.learnerBubble}>
                  <Text style={s.bubbleText}>{m.text}</Text>
                </View>
                {m.correction && (
                  <View style={s.fix}>
                    <Text style={s.fixLabel}>A more natural way to say it</Text>
                    <Pressable accessibilityLabel={`${m.correction.fixed}`} accessibilityRole="button" onPress={() => speak(m.correction!.fixed, SPANISH_LANG)}>
                      <Text style={s.fixText}>{m.correction.fixed}</Text>
                    </Pressable>
                    <Text style={s.fixNote}>{m.correction.note}</Text>
                  </View>
                )}
              </View>
            ),
          )}
          {busy && (
            <View style={s.partnerRow}>
              <Image source={AVATAR} style={s.avatar} />
              <View style={s.partnerBubble}>
                <Text style={[s.bubbleText, s.typing]}>• • •</Text>
              </View>
            </View>
          )}
        </View>

        {error && <Text style={s.error}>{error}</Text>}

        <View style={s.footer}>
          <Pressable accessibilityLabel={`Read ${PARTNER_NAME}'s replies aloud`} onPress={toggleVoice} hitSlop={8} accessibilityRole="switch" accessibilityState={{ checked: voiceOn }}>
            <Text style={s.footerText}>{voiceOn ? "☑" : "☐"} Read {PARTNER_NAME}&apos;s replies aloud</Text>
          </Pressable>
          <Pressable accessibilityLabel="Start over" accessibilityRole="button" onPress={restart} hitSlop={8}>
            <Text style={s.footerText}>Start over</Text>
          </Pressable>
        </View>
      </ScrollView>

      <View style={s.composer}>
        <TextInput
          value={draft}
          onChangeText={(t) => setDraft(t.slice(0, MAX_LEARNER_CHARS))}
          placeholder={listening ? "Te escucho…" : canListen ? "Escribe o habla en español…" : "Escribe en español…"}
          placeholderTextColor={colors.inkMuted}
          style={s.input}
          multiline
          autoCorrect={false}
          autoCapitalize="sentences"
        />
        {canListen && (
          <Pressable
            onPress={() => void toggleListening()}
            disabled={busy}
            style={[s.mic, listening && s.micOn]}
            accessibilityRole="button"
            accessibilityLabel={listening ? "Stop listening" : `Talk to ${PARTNER_NAME} out loud`}
          >
            <Text style={[s.micText, listening && s.micTextOn]}>{listening ? "■" : "🎤"}</Text>
          </Pressable>
        )}
        <Pressable accessibilityLabel="Send" onPress={() => void send()} disabled={busy || !draft.trim()} style={[s.send, (busy || !draft.trim()) && s.sendOff]} accessibilityRole="button">
          <Text style={s.sendText}>Send</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, paddingBottom: 24 },
  hero: { ...card, flexDirection: "row", alignItems: "center", gap: 14, padding: 16, backgroundColor: colors.saffronSoft },
  heroAvatar: { width: 64, height: 64, borderRadius: 32, borderWidth: 3, borderColor: "#fff" },
  heroTitle: { fontFamily: fonts.display, fontSize: 24, color: colors.ink },
  heroBody: { marginTop: 4, fontSize: 14, lineHeight: 19, color: colors.inkSoft },
  levels: { gap: 8, paddingVertical: 14 },
  chip: { borderWidth: 1, borderColor: colors.border, backgroundColor: "#fff", borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8 },
  chipOn: { backgroundColor: colors.sea, borderColor: colors.sea },
  chipText: { fontSize: 14, color: colors.ink },
  chipTextOn: { color: "#fff", fontWeight: "600" },
  chat: { ...card, padding: 14, gap: 14 },
  partnerRow: { flexDirection: "row", alignItems: "flex-end", gap: 8 },
  partnerCol: { maxWidth: "85%" },
  avatar: { width: 34, height: 34, borderRadius: 17, backgroundColor: colors.saffronSoft },
  partnerBubble: { backgroundColor: colors.seaSoft, borderRadius: 18, borderBottomLeftRadius: 6, paddingHorizontal: 14, paddingVertical: 10 },
  learnerRow: { alignItems: "flex-end" },
  learnerBubble: { maxWidth: "85%", backgroundColor: colors.saffronSoft, borderRadius: 18, borderBottomRightRadius: 6, paddingHorizontal: 14, paddingVertical: 10 },
  bubbleText: { fontSize: 17, lineHeight: 24, color: colors.ink },
  typing: { color: colors.inkMuted, letterSpacing: 2 },
  actions: { flexDirection: "row", gap: 16, marginTop: 4, paddingLeft: 4 },
  action: { fontSize: 13, color: colors.sea, fontWeight: "600" },
  topicBar: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8, backgroundColor: "#FFF6E8", borderRadius: 14, paddingHorizontal: 14, paddingVertical: 10, marginBottom: 12 },
  topicText: { fontSize: 14, fontWeight: "600", color: colors.ink },
  translation: { marginTop: 4, paddingLeft: 4, fontSize: 14, fontStyle: "italic", color: colors.inkSoft },
  fix: { marginTop: 8, maxWidth: "85%", borderRadius: 16, borderLeftWidth: 5, borderLeftColor: colors.success, backgroundColor: "#16A34A14", padding: 12 },
  fixLabel: { fontSize: 13, fontWeight: "700", color: "#166534" },
  fixText: { marginTop: 4, fontSize: 16, color: colors.ink },
  fixNote: { marginTop: 4, fontSize: 14, color: colors.inkSoft },
  error: { marginTop: 12, borderRadius: 12, backgroundColor: colors.roseSoft, padding: 10, fontSize: 14, color: "#9F1239" },
  footer: { marginTop: 14, flexDirection: "row", justifyContent: "space-between" },
  footerText: { fontSize: 13, color: colors.inkSoft },
  composer: { flexDirection: "row", alignItems: "flex-end", gap: 8, padding: 10, borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: "#fff" },
  input: { flex: 1, minHeight: 46, maxHeight: 120, borderWidth: 1, borderColor: colors.border, borderRadius: 22, paddingHorizontal: 16, paddingTop: 12, paddingBottom: 12, fontSize: 17, color: colors.ink, backgroundColor: colors.background },
  send: { height: 46, borderRadius: 23, paddingHorizontal: 20, justifyContent: "center", backgroundColor: colors.saffron },
  sendOff: { opacity: 0.5 },
  sendText: { fontSize: 15, fontWeight: "700", color: colors.ink },
  mic: { width: 46, height: 46, borderRadius: 23, justifyContent: "center", alignItems: "center", backgroundColor: colors.saffronSoft },
  micOn: { backgroundColor: colors.foreground },
  micText: { fontSize: 20 },
  micTextOn: { color: "#fff", fontSize: 16 },
});
