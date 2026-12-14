import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { AppStackParamList } from "@/navigation/types";
import { useAuth } from "@/lib/auth/AuthContext";
import {
  MIN_OPEN_ANSWERS,
  loadAppSurvey,
  openStoreRating,
  submitAppSurvey,
  type AppSurveyInfo,
  type SubmitResult,
} from "@/lib/appSurvey";
import { card, colors, fonts } from "@/ui/theme";

// The Spanish app's feedback survey (lib/appSurvey.ts): the website's
// survey questions, and 2 free months for finishing it, once per account.
// The months go on when the answers are sent; the optional "rate the app"
// link on the thank-you screen has nothing to do with them.

type Props = NativeStackScreenProps<AppStackParamList, "FeedbackSurvey">;

function longDate(iso: string | null): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? null : d.toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" });
}

export default function FeedbackSurveyScreen({ navigation }: Props) {
  const { refreshAccess } = useAuth();
  const [info, setInfo] = useState<AppSurveyInfo | null | undefined>(undefined);
  const [choices, setChoices] = useState<Record<string, string>>({});
  const [open, setOpen] = useState<Record<string, string>>({});
  const [followUpOk, setFollowUpOk] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Extract<SubmitResult, { ok: true }> | null>(null);

  useEffect(() => {
    void loadAppSurvey(true).then(setInfo);
  }, []);

  const answered = Object.values(open).filter((a) => a.trim()).length;

  async function send() {
    if (sending) return;
    if (answered < MIN_OPEN_ANSWERS) {
      setError(`Please answer at least ${MIN_OPEN_ANSWERS} of the written questions.`);
      return;
    }
    setSending(true);
    setError(null);
    const r = await submitAppSurvey({ choices, open, followUpOk });
    setSending(false);
    if (!r.ok) {
      setError(r.error);
      return;
    }
    setResult(r);
    void refreshAccess();
  }

  if (info === undefined) {
    return (
      <View style={s.center}>
        <ActivityIndicator color={colors.foreground} />
      </View>
    );
  }

  if (info === null) {
    return (
      <View style={s.center}>
        <Text style={s.body}>The survey couldn't load. Check that you're logged in and online, then try again.</Text>
      </View>
    );
  }

  if (result) {
    const until = longDate(result.until);
    return (
      <ScrollView style={s.screen} contentContainerStyle={s.content}>
        <View style={s.card}>
          <Text style={s.title}>Thank you!</Text>
          <Text style={s.body}>
            {result.rewarded
              ? result.method === "stripe"
                ? `Your ${result.months} free months are on. Your next ${result.months} monthly bills will be $9 lower each, so the lessons are free.`
                : `Your ${result.months} free months are on. Every lesson is open${until ? ` until ${until}` : ""}.`
              : `Your answers are in. Your ${result.months} free months will be on within the hour.`}
          </Text>
          <Text style={s.body}>We read every answer. It goes straight into what we build next.</Text>
          <Pressable accessibilityLabel="Go to your lessons" accessibilityRole="button" style={s.primaryBtn} onPress={() => navigation.navigate("NewCourse")}>
            <Text style={s.primaryBtnText}>Go to your lessons</Text>
          </Pressable>
        </View>
        <Pressable accessibilityLabel="Enjoying Deep End? Rate the app" accessibilityRole="button" style={s.rateLink} onPress={() => void openStoreRating()}>
          <Text style={s.rateLinkText}>Enjoying Deep End? Rate the app</Text>
        </Pressable>
      </ScrollView>
    );
  }

  if (info.done) {
    return (
      <View style={s.center}>
        <Text style={s.title}>You've already answered</Text>
        <Text style={s.body}>Thank you! Your free months are on your account.</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView style={s.screen} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
        <View style={s.card}>
          <Text style={s.title}>{info.months} free months for your feedback</Text>
          <Text style={s.body}>
            Tell us what works and what doesn't. Answer at least {MIN_OPEN_ANSWERS} of the written questions and get {info.months} free
            months of every lesson. About 10 minutes.
          </Text>
        </View>

        {info.choices.map((q) => (
          <View key={q.id} style={s.card}>
            <Text style={s.prompt}>{q.prompt}</Text>
            <View style={s.options}>
              {q.options.map((o) => {
                const on = choices[q.id] === o;
                return (
                  <Pressable accessibilityLabel={`${o}`} accessibilityRole="button" key={o} style={[s.option, on && s.optionOn]} onPress={() => setChoices((c) => ({ ...c, [q.id]: o }))}>
                    <Text style={[s.optionText, on && s.optionTextOn]}>{o}</Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        ))}

        {info.open.map((q) => (
          <View key={q.id} style={s.card}>
            <Text style={s.prompt}>{q.prompt}</Text>
            <Text style={s.hint}>{q.hint}</Text>
            <TextInput
              style={s.input}
              multiline
              value={open[q.id] ?? ""}
              onChangeText={(t) => setOpen((a) => ({ ...a, [q.id]: t }))}
              placeholder="Your answer"
              placeholderTextColor={colors.inkMuted}
              maxLength={4000}
              textAlignVertical="top"
            />
          </View>
        ))}

        <Pressable accessibilityLabel="It's OK to email me with a follow-up question." accessibilityState={{ checked: followUpOk }} accessibilityRole="checkbox" style={s.checkRow} onPress={() => setFollowUpOk((v) => !v)}>
          <View style={[s.checkbox, followUpOk && s.checkboxOn]}>{followUpOk && <Text style={s.checkMark}>✓</Text>}</View>
          <Text style={s.checkText}>It's OK to email me with a follow-up question.</Text>
        </Pressable>

        {error && <Text style={s.error}>{error}</Text>}
        <Pressable accessibilityLabel={sending ? "Sending" : `Send and get ${info.months} free months`} accessibilityRole="button" style={[s.primaryBtn, (sending || answered < MIN_OPEN_ANSWERS) && s.btnDim]} onPress={send} disabled={sending}>
          {sending ? <ActivityIndicator color="#fff" /> : <Text style={s.primaryBtnText}>Send and get {info.months} free months</Text>}
        </Pressable>
        <Text style={s.counter}>
          {answered} of {MIN_OPEN_ANSWERS} written answers{answered >= MIN_OPEN_ANSWERS ? " ✓" : ""}
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, gap: 12, paddingBottom: 48 },
  center: { flex: 1, backgroundColor: colors.background, alignItems: "center", justifyContent: "center", padding: 24, gap: 8 },
  card: { ...card, padding: 16, gap: 8 },
  title: { fontFamily: fonts.display, fontSize: 22, color: colors.ink, textAlign: "left" },
  body: { fontSize: 15, lineHeight: 21, color: colors.inkSoft },
  prompt: { fontSize: 15.5, lineHeight: 21, color: colors.ink, fontWeight: "600" },
  hint: { fontSize: 13, lineHeight: 18, color: colors.inkMuted },
  input: {
    borderWidth: 1,
    borderColor: "#2A151322",
    borderRadius: 12,
    padding: 12,
    minHeight: 96,
    fontSize: 15,
    color: colors.ink,
    backgroundColor: colors.background,
  },
  options: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  option: { borderWidth: 1, borderColor: "#2A151322", borderRadius: 999, paddingVertical: 8, paddingHorizontal: 12 },
  optionOn: { backgroundColor: colors.foreground, borderColor: colors.foreground },
  optionText: { fontSize: 14, color: colors.ink },
  optionTextOn: { color: "#fff", fontWeight: "600" },
  checkRow: { flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 4 },
  checkbox: { width: 22, height: 22, borderRadius: 6, borderWidth: 1.5, borderColor: colors.foreground, alignItems: "center", justifyContent: "center" },
  checkboxOn: { backgroundColor: colors.foreground },
  checkMark: { color: "#fff", fontSize: 14, fontWeight: "700" },
  checkText: { flex: 1, fontSize: 14, color: colors.inkSoft },
  error: { color: colors.foreground, fontSize: 14 },
  primaryBtn: { backgroundColor: colors.foreground, borderRadius: 12, paddingVertical: 14, alignItems: "center", marginTop: 4 },
  primaryBtnText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  btnDim: { opacity: 0.55 },
  counter: { textAlign: "center", fontSize: 13, color: colors.inkMuted },
  rateLink: { alignItems: "center", paddingVertical: 12 },
  rateLinkText: { fontSize: 14, color: colors.sea, textDecorationLine: "underline" },
});
