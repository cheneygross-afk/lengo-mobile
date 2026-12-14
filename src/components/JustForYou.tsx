// "Just for you" ("Para ti" from Intermediate up) at the end of a lesson of
// the new Spanish course, as on the website (lengo:
// src/components/lessons/TopicCorner.tsx): a video in the learner's topic,
// and the previous unit's reading and writing in that topic. Extra
// practice: it doesn't count toward the lesson's score. Also used after a
// Read and write for its "Watch next" video alone.
import { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { colors, fonts } from "@/ui/theme";
import TapText from "@/components/TapText";
import VideoCard from "@/components/VideoCard";
import VideoQuizModal from "@/components/VideoQuizModal";
import { INTEREST_TOPICS, TOPIC_EMOJI, TOPIC_LABELS, TOPIC_LABELS_ES, pickVersion, type InterestTopic } from "@/lib/interests";
import type { LessonVideo } from "@/lib/lessons/lessonVideos";
import type { NewUnitData } from "@/lib/lessons/newCourse";
import { SPANISH_LANG } from "@/lib/speech";

const COPY = {
  en: { title: "Just for you", intro: "Extra practice on a topic you picked. It doesn't count toward your score.", change: "Change topic", watch: "Watch", read: "Read", write: "Write", showEnglish: "Show the English", hideEnglish: "Hide the English", right: "Right!", notQuite: "Not quite.", writeHere: "Write here…", showModel: "Show a model answer", model: "A model answer:", watchNext: "Watch next" },
  es: { title: "Para ti", intro: "Práctica extra sobre un tema que elegiste. No cuenta para tu puntuación.", change: "Cambiar de tema", watch: "Mira", read: "Lee", write: "Escribe", showEnglish: "Ver en inglés", hideEnglish: "Ocultar el inglés", right: "¡Correcto!", notQuite: "No del todo.", writeHere: "Escribe aquí…", showModel: "Ver una respuesta modelo", model: "Una respuesta modelo:", watchNext: "Mira después" },
};

type Props =
  | { corner: NewUnitData["corner"]; partSlug: string; spanish: boolean; accent: string; video?: undefined }
  | { video: LessonVideo; spanish: boolean; accent: string; corner?: undefined; partSlug?: undefined };

export default function JustForYou(props: Props) {
  const { spanish, accent } = props;
  const copy = COPY[spanish ? "es" : "en"];
  const labels = spanish ? TOPIC_LABELS_ES : TOPIC_LABELS;
  const part = props.corner ? props.corner.parts[props.partSlug] : undefined;
  const versions = props.corner?.versions ?? {};
  const videos = part?.videos ?? {};
  const available = useMemo(() => INTEREST_TOPICS.filter((t) => versions[t] || videos[t]), [versions, videos]);
  const [swapped, setSwapped] = useState<InterestTopic | null>(null);
  const [choosing, setChoosing] = useState(false);
  const [quizVideo, setQuizVideo] = useState<LessonVideo | null>(null);

  if (props.video) {
    return (
      <View style={s.box}>
        <Text style={s.kicker}>{copy.watchNext}</Text>
        <VideoCard video={props.video} variant="row" onQuiz={() => setQuizVideo(props.video ?? null)} />
        <VideoQuizModal video={quizVideo} onClose={() => setQuizVideo(null)} />
      </View>
    );
  }
  if (!available.length) return null;
  const topic = swapped ?? pickVersion(available, null, part?.order ?? 0) ?? available[0];
  const version = versions[topic];
  const video = videos[topic];

  return (
    <View style={s.box}>
      <Text style={s.title}>{copy.title}</Text>
      <Text style={s.intro}>{copy.intro}</Text>
      <View style={s.topicRow}>
        <Text style={s.topic}>
          {TOPIC_EMOJI[topic]} {labels[topic]}
        </Text>
        {available.length > 1 && (
          <Pressable accessibilityLabel={`${copy.change}`} onPress={() => setChoosing((c) => !c)} hitSlop={8} accessibilityRole="button">
            <Text style={s.link}>{copy.change}</Text>
          </Pressable>
        )}
      </View>
      {choosing && (
        <View style={s.chips}>
          {available.map((t) => (
            <Pressable accessibilityLabel={`${TOPIC_EMOJI[t]} ${labels[t]}`} accessibilityRole="button"
              key={t}
              onPress={() => {
                setSwapped(t);
                setChoosing(false);
              }}
              style={[s.chip, t === topic && s.chipOn]}
              accessibilityState={{ selected: t === topic }}
            >
              <Text style={[s.chipText, t === topic && s.chipTextOn]}>
                {TOPIC_EMOJI[t]} {labels[t]}
              </Text>
            </Pressable>
          ))}
        </View>
      )}
      {video && (
        <View style={s.section}>
          <Text style={s.kicker}>{copy.watch}</Text>
          <VideoCard video={video} variant="row" onQuiz={() => setQuizVideo(video)} />
        </View>
      )}
      {version && <Reading key={topic} version={version} copy={copy} accent={accent} />}
      <VideoQuizModal video={quizVideo} onClose={() => setQuizVideo(null)} />
    </View>
  );
}

function Reading({ version, copy, accent }: { version: NonNullable<NewUnitData["corner"]["versions"][InterestTopic]>; copy: (typeof COPY)["en"]; accent: string }) {
  const [english, setEnglish] = useState(false);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [text, setText] = useState("");
  const [model, setModel] = useState(false);
  return (
    <>
      <View style={s.section}>
        <Text style={s.kicker}>{copy.read}</Text>
        <Text style={s.readTitle}>{version.title}</Text>
        {version.text.map((p, i) => (
          <TapText key={i} text={p} lang={SPANISH_LANG} style={s.para} />
        ))}
        {version.english && (
          <>
            <Pressable accessibilityLabel={`${english ? copy.hideEnglish : copy.showEnglish}`} accessibilityRole="button" onPress={() => setEnglish((e) => !e)} hitSlop={8}>
              <Text style={s.link}>{english ? copy.hideEnglish : copy.showEnglish}</Text>
            </Pressable>
            {english && <Text style={s.english}>{version.english}</Text>}
          </>
        )}
        {version.questions.map(([q, options, right, why], qi) => {
          const picked = answers[qi];
          return (
            <View key={qi} style={s.question}>
              <Text style={s.qText}>
                {qi + 1}. {q}
              </Text>
              {options.map((o, oi) => {
                const chosen = picked === oi;
                const show = picked !== undefined;
                return (
                  <Pressable accessibilityLabel={`${o}`} accessibilityRole="button"
                    key={oi}
                    disabled={show}
                    onPress={() => setAnswers((a) => ({ ...a, [qi]: oi }))}
                    style={[s.option, show && oi === right && s.optionRight, chosen && oi !== right && s.optionWrong]}
                  >
                    <Text style={s.optionText}>{o}</Text>
                  </Pressable>
                );
              })}
              {picked !== undefined && (
                <Text style={[s.why, { color: picked === right ? "#15803d" : colors.foreground }]}>
                  {picked === right ? copy.right : copy.notQuite} {why}
                </Text>
              )}
            </View>
          );
        })}
      </View>
      <View style={s.section}>
        <Text style={s.kicker}>{copy.write}</Text>
        <Text style={s.para}>{version.prompt}</Text>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder={copy.writeHere}
          multiline
          style={[s.input, { borderColor: accent }]}
          autoCapitalize="sentences"
        />
        <Pressable accessibilityLabel={`${copy.showModel}`} accessibilityRole="button" onPress={() => setModel((m) => !m)} hitSlop={8}>
          <Text style={s.link}>{copy.showModel}</Text>
        </Pressable>
        {model && (
          <>
            <Text style={s.modelLabel}>{copy.model}</Text>
            <TapText text={version.model} lang={SPANISH_LANG} style={s.para} />
          </>
        )}
      </View>
    </>
  );
}

const s = StyleSheet.create({
  box: { marginTop: 18, backgroundColor: "#ffffffe6", borderRadius: 20, borderWidth: 1, borderColor: "#2A151314", padding: 16, gap: 8 },
  title: { fontFamily: fonts.display, fontSize: 22, color: colors.ink },
  intro: { fontSize: 13, color: colors.inkSoft, lineHeight: 19 },
  topicRow: { flexDirection: "row", alignItems: "center", gap: 12, flexWrap: "wrap", marginTop: 4 },
  topic: { fontSize: 15, fontWeight: "700", color: colors.ink },
  link: { fontSize: 14, color: colors.ink, textDecorationLine: "underline", marginTop: 4 },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  chip: { borderWidth: 1, borderColor: "#2A151333", borderRadius: 999, paddingVertical: 5, paddingHorizontal: 11 },
  chipOn: { backgroundColor: colors.ink, borderColor: colors.ink },
  chipText: { fontSize: 13, color: colors.ink },
  chipTextOn: { color: "#fff" },
  section: { marginTop: 10, gap: 6 },
  kicker: { fontSize: 11, fontWeight: "700", letterSpacing: 1, textTransform: "uppercase", color: colors.inkMuted },
  readTitle: { fontFamily: fonts.display, fontSize: 18, color: colors.ink },
  para: { fontSize: 16, lineHeight: 24, color: colors.ink },
  english: { fontSize: 14, lineHeight: 21, color: colors.inkSoft, fontStyle: "italic" },
  question: { marginTop: 8, gap: 6 },
  qText: { fontSize: 15, fontWeight: "600", color: colors.ink, lineHeight: 21 },
  option: { borderWidth: 1, borderColor: "#2A151322", borderRadius: 12, paddingVertical: 9, paddingHorizontal: 12, backgroundColor: "#fff" },
  optionRight: { backgroundColor: "#16A34A1A", borderColor: "#16A34A88" },
  optionWrong: { backgroundColor: "#8B00001A", borderColor: "#8B000066" },
  optionText: { fontSize: 15, color: colors.ink },
  why: { fontSize: 13, lineHeight: 19 },
  input: { minHeight: 96, borderWidth: 1.5, borderRadius: 12, padding: 12, fontSize: 16, color: colors.ink, backgroundColor: "#fff", textAlignVertical: "top" },
  modelLabel: { fontSize: 13, fontWeight: "700", color: colors.inkSoft, marginTop: 6 },
});
