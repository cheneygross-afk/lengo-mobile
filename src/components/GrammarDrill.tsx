// The practice drill under a grammar guide: 10 to 12 questions on the
// guide's one concept, one at a time, with the reason after each answer and
// a score at the end. The website has the same under each guide
// (src/components/grammar/GrammarDrill.tsx there); the questions are synced
// from it (src/lib/grammar/drill-types.ts). Nothing is saved.
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import TapText from "@/components/TapText";
import { useScriptKeyboard } from "@/components/ScriptKeyboard";
import { answerLanguageFor, gradeFreeText, optionOrder } from "@/lib/grading";
import { drillAsk, type DrillQuestion } from "@/lib/grammar/drill-types";
import type { SpeechLang } from "@/lib/speech";

type Answer = { correct: boolean; picked?: number; note?: string };

/** A fresh question order for each round after the first. */
function shuffled<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function GrammarDrill({ questions, lang }: { questions: DrillQuestion[]; lang: SpeechLang }) {
  const [started, setStarted] = useState(false);
  const [order, setOrder] = useState<DrillQuestion[]>(questions);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [typed, setTyped] = useState("");
  const answer = answers[index];
  const kb = useScriptKeyboard(lang, typed, setTyped, started && !answer);

  if (questions.length === 0) return null;
  const round = started ? order : questions;
  const done = started && index >= round.length;
  const q = round[Math.min(index, round.length - 1)];
  const score = answers.filter((a) => a.correct).length;

  const start = (fresh: boolean) => {
    setOrder(fresh ? shuffled(questions) : questions);
    setIndex(0);
    setAnswers([]);
    setTyped("");
    setStarted(true);
  };
  const record = (a: Answer) => setAnswers((prev) => [...prev.slice(0, index), a]);
  const next = () => {
    setTyped("");
    setIndex((i) => i + 1);
  };
  const check = () => {
    if (q.kind !== "type" || !typed.trim()) return;
    const result = gradeFreeText(typed, q.answers, { lang: answerLanguageFor(lang), pronouns: lang.startsWith("es") });
    record({ correct: result.correct, note: result.note });
  };

  return (
    <View style={s.card}>
      <View style={s.headRow}>
        <Text style={s.title}>Practice drill</Text>
        {started && !done && (
          <Text style={s.count}>
            {index + 1} of {round.length}
          </Text>
        )}
      </View>

      {!started && (
        <>
          <Text style={s.lead}>{questions.length} quick questions on just this topic. See the reason after each one.</Text>
          <Pressable accessibilityRole="button" accessibilityLabel="Start the drill" style={s.btn} onPress={() => start(false)}>
            <Text style={s.btnText}>Start the drill</Text>
          </Pressable>
        </>
      )}

      {started && !done && (
        <View>
          <View style={s.track}>
            <View style={[s.bar, { width: `${(index / round.length) * 100}%` }]} />
          </View>
          <TapText text={drillAsk(q)} lang={lang} style={s.ask} />
          {q.text ? <TapText text={q.text} lang={lang} mode="target" style={s.text} /> : null}

          {q.kind === "pick" ? (
            <View style={s.options}>
              {optionOrder(`${q.ask}${q.text}`, q.options).map((i) => {
                const right = i === 0;
                const chosen = answer?.picked === i;
                return (
                  <Pressable
                    key={i}
                    accessibilityRole="button"
                    accessibilityLabel={q.options[i]}
                    disabled={!!answer}
                    onPress={() => record({ correct: right, picked: i })}
                    style={[s.option, answer && (right ? s.optionRight : chosen ? s.optionWrong : s.optionDim)]}
                  >
                    <Text style={s.optionText}>{q.options[i]}</Text>
                  </Pressable>
                );
              })}
            </View>
          ) : (
            <View>
              <View style={s.typeRow}>
                <TextInput
                  value={typed}
                  onChangeText={kb.onChangeText}
                  showSoftInputOnFocus={kb.showSoftInputOnFocus}
                  editable={!answer}
                  placeholder="Type your answer"
                  accessibilityLabel="Your answer"
                  autoCapitalize="none"
                  autoCorrect={false}
                  onSubmitEditing={check}
                  style={s.input}
                />
                {!answer && (
                  <Pressable accessibilityRole="button" accessibilityLabel="Check" style={[s.btn, s.checkBtn, !typed.trim() && s.btnOff]} onPress={check}>
                    <Text style={s.btnText}>Check</Text>
                  </Pressable>
                )}
              </View>
              {!answer && kb.panel}
            </View>
          )}

          {answer && (
            <View style={[s.feedback, answer.correct ? s.feedbackRight : s.feedbackWrong]}>
              <Text style={[s.verdict, { color: answer.correct ? "#166534" : "#991b1b" }]}>
                {answer.correct ? "Right!" : "Not quite."}
                {q.kind === "type" && !answer.correct ? ` The answer is ${q.answers[0]}.` : ""}
              </Text>
              {answer.note ? <Text style={s.why}>{answer.note}</Text> : null}
              <TapText text={q.why} lang={lang} style={s.why} />
              <Pressable accessibilityRole="button" accessibilityLabel="Next" style={[s.btn, { marginTop: 10 }]} onPress={next}>
                <Text style={s.btnText}>{index + 1 < round.length ? "Next question" : "See my score"}</Text>
              </Pressable>
            </View>
          )}
        </View>
      )}

      {done && (
        <View>
          <Text style={s.score}>
            {score} of {round.length} right
          </Text>
          <Text style={s.lead}>
            {score === round.length
              ? "Every one. You've got this topic."
              : score >= Math.ceil(round.length * 0.7)
                ? "Solid. Run it again to make the rest stick."
                : "Read the guide above once more, then run the drill again."}
          </Text>
          <Pressable accessibilityRole="button" accessibilityLabel="Practice again" style={s.btn} onPress={() => start(true)}>
            <Text style={s.btnText}>Practice again</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  card: { marginTop: 28, borderWidth: 1, borderColor: "#2A151312", borderRadius: 16, backgroundColor: "#fff", padding: 16 },
  headRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 },
  title: { fontSize: 18, fontWeight: "700", color: "#2A1513" },
  count: { fontSize: 13, color: "#2A151399" },
  lead: { fontSize: 14, lineHeight: 20, color: "#2A1513b3", marginBottom: 12 },
  track: { height: 6, borderRadius: 3, backgroundColor: "#2A15131a", marginVertical: 10 },
  bar: { height: 6, borderRadius: 3, backgroundColor: "#16a34a" },
  ask: { fontSize: 14, color: "#2A1513b3", marginBottom: 4 },
  text: { fontSize: 18, fontWeight: "600", color: "#2A1513", marginBottom: 12, lineHeight: 26 },
  options: { gap: 8 },
  option: { borderWidth: 1, borderColor: "#2A151326", borderRadius: 12, paddingVertical: 12, paddingHorizontal: 14 },
  optionRight: { borderColor: "#16a34a", backgroundColor: "#16a34a1a" },
  optionWrong: { borderColor: "#dc2626", backgroundColor: "#dc26261a" },
  optionDim: { opacity: 0.55 },
  optionText: { fontSize: 16, color: "#2A1513" },
  typeRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#2A151333",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 16,
    color: "#2A1513",
    backgroundColor: "#fff",
  },
  feedback: { marginTop: 14, borderRadius: 14, borderWidth: 1, padding: 12 },
  feedbackRight: { borderColor: "#16a34a40", backgroundColor: "#16a34a14" },
  feedbackWrong: { borderColor: "#dc262633", backgroundColor: "#dc26260f" },
  verdict: { fontSize: 15, fontWeight: "700", marginBottom: 4 },
  why: { fontSize: 14, lineHeight: 20, color: "#2A1513cc", marginTop: 2 },
  score: { fontSize: 22, fontWeight: "800", color: "#2A1513", marginBottom: 4 },
  btn: { backgroundColor: "#8B0000", borderRadius: 999, paddingVertical: 13, paddingHorizontal: 20, alignItems: "center" },
  checkBtn: { paddingVertical: 11 },
  btnOff: { opacity: 0.5 },
  btnText: { color: "#fff", fontWeight: "700", fontSize: 15 },
});
