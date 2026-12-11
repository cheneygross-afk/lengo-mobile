import { Image, StyleSheet, Text, View } from "react-native";
import { LEVEL_COLORS, colors, fonts } from "@/ui/theme";
import { miniText as t } from "@/ui/FeatureTile";

// The small white example cards inside Home's feature tiles, drawn like the
// ones on the website's "What's inside" tiles. Static: nothing moves.

type Lang = "es" | "fr" | "de" | "pt" | "it" | "ja" | "zh" | "ko" | "en";

const LESSON_QUESTION: Record<Lang, string> = {
  es: "Soy or estoy?",
  fr: "Je suis or j'ai?",
  de: "Bin or habe?",
  pt: "Sou or estou?",
  it: "Sono or sto?",
  ja: "は or が?",
  zh: "的 or 得?",
  ko: "은 or 는?",
  en: "¿Do o does?",
};

const FLASHCARD: Record<Lang, [string, string]> = {
  es: ["la playa", "the beach"],
  fr: ["la plage", "the beach"],
  de: ["der Strand", "the beach"],
  pt: ["a praia", "the beach"],
  it: ["la spiaggia", "the beach"],
  ja: ["海", "the sea"],
  zh: ["海边", "the beach"],
  ko: ["바다", "the sea"],
  en: ["the beach", "la playa"],
};

function langOf(l: string): Lang {
  return (l in LESSON_QUESTION ? l : "es") as Lang;
}

export function LessonPreview({ lang }: { lang: string }) {
  return (
    <View>
      <Text style={t.strong}>{LESSON_QUESTION[langOf(lang)]}</Text>
      <View style={s.dots}>
        {Array.from({ length: 20 }, (_, i) => (
          <View key={i} style={[s.dot, { backgroundColor: i < 12 ? colors.success : "#E7E2DA" }]} />
        ))}
      </View>
      <Text style={[t.small, { marginTop: 5 }]}>{lang === "en" ? "Pregunta 12 de 20" : "Question 12 of 20"}</Text>
    </View>
  );
}

export function FlashcardPreview({ lang }: { lang: string }) {
  const [front, back] = FLASHCARD[langOf(lang)];
  return (
    <View style={{ alignItems: "center" }}>
      <Text style={s.cardFront}>{front}</Text>
      <View style={s.dashed} />
      <Text style={[t.base, { color: "#2A151399" }]}>{back}</Text>
      <View style={s.chipRow}>
        <Text style={[s.chip, { backgroundColor: "#FEF2F2", color: "#B91C1C" }]}>{lang === "en" ? "Otra vez" : "Again"}</Text>
        <Text style={[s.chip, { backgroundColor: "#F0FDF4", color: "#15803D" }]}>{lang === "en" ? "Bien" : "Good"}</Text>
      </View>
    </View>
  );
}

export function StoryPreview() {
  return (
    <View>
      <View style={s.storyHead}>
        <Text style={[t.small, { color: colors.ink, fontWeight: "700", flex: 1 }]}>Un día en la playa</Text>
        <Text style={[s.levelPill, { backgroundColor: LEVEL_COLORS[0] }]}>Beginner</Text>
      </View>
      <Text style={[t.base, { marginTop: 5 }]}>
        Los niños construyen un castillo de <Text style={s.hl}>arena</Text>.
      </Text>
      <Text style={[t.small, { color: colors.sea, marginTop: 3 }]}>arena · sand</Text>
    </View>
  );
}

export function ReviewPreview({ lang, due }: { lang: string; due?: number }) {
  const rows = lang === "en"
    ? ["Preguntas falladas", "Lecciones anteriores", "Tarjetas de hoy"]
    : ["Missed questions", "Earlier lessons", "Cards due today"];
  // On Home, the learner's real count instead of sample ticks (which read as
  // their own progress before they had studied anything).
  if (due !== undefined) {
    const es = lang === "en";
    return (
      <View style={{ gap: 4 }}>
        <Text style={[t.strong, { fontSize: 22 }]}>{due}</Text>
        <Text style={[t.small, { color: colors.ink, fontSize: 12 }]}>
          {due > 0 ? (es ? "para hoy" : "to review today") : es ? "Nada pendiente" : "Nothing due yet"}
        </Text>
      </View>
    );
  }
  return (
    <View style={{ gap: 5 }}>
      {rows.map((r, i) => (
        <View key={r} style={s.reviewRow}>
          <View style={[s.tick, i < 2 ? s.tickDone : null]}>
            {i < 2 ? <Text style={s.tickMark}>✓</Text> : null}
          </View>
          <Text style={[t.small, { color: colors.ink, fontSize: 12 }]}>{r}</Text>
        </View>
      ))}
    </View>
  );
}

export function WritingPreview() {
  return (
    <View>
      <Text style={t.base}>
        Yo <Text style={s.wrong}>soy</Text> <Text style={s.right}>estoy</Text> cansado hoy.
      </Text>
      <Text style={s.feedback}>
        How you feel today takes <Text style={{ fontWeight: "700" }}>estar</Text>.
      </Text>
    </View>
  );
}

const LUZ = require("../../assets/talk/luz-avatar.webp");

export function TalkPreview() {
  return (
    <View style={{ gap: 5 }}>
      <View style={{ flexDirection: "row", alignItems: "flex-end", gap: 5 }}>
        <Image source={LUZ} style={{ width: 20, height: 20, borderRadius: 10 }} />
        <Text style={[t.base, s.bubbleLuz]}>¿Qué tal tu día?</Text>
      </View>
      <Text style={[t.base, s.bubbleMe]}>¡Muy bien, gracias!</Text>
    </View>
  );
}

export function VerbPreview() {
  return (
    <View>
      <Text style={t.small}>tener · present</Text>
      <View style={[s.verbRow, { marginTop: 6 }]}>
        <Text style={[t.base, { color: "#2A151399", width: 20 }]}>yo</Text>
        <Text style={s.verbOk}>tengo</Text>
        <Text style={{ color: "#15803D", fontWeight: "700" }}>✓</Text>
      </View>
      <View style={[s.verbRow, { marginTop: 4 }]}>
        <Text style={[t.base, { color: "#2A151399", width: 20 }]}>tú</Text>
        <Text style={s.verbBlank}>…</Text>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  bubbleLuz: { flexShrink: 1, backgroundColor: colors.seaSoft, borderRadius: 10, borderBottomLeftRadius: 3, paddingHorizontal: 7, paddingVertical: 3, overflow: "hidden" },
  bubbleMe: { alignSelf: "flex-end", backgroundColor: colors.saffronSoft, borderRadius: 10, borderBottomRightRadius: 3, paddingHorizontal: 7, paddingVertical: 3, overflow: "hidden" },
  dots: { flexDirection: "row", gap: 2, marginTop: 8 },
  dot: { flex: 1, height: 5, borderRadius: 3 },
  cardFront: { fontFamily: fonts.display, fontSize: 17, color: colors.foreground },
  dashed: { alignSelf: "stretch", borderTopWidth: 1, borderStyle: "dashed", borderColor: "#2A151326", marginVertical: 4 },
  chipRow: { flexDirection: "row", gap: 6, marginTop: 7 },
  chip: { fontSize: 11, fontWeight: "700", paddingHorizontal: 8, paddingVertical: 2, borderRadius: 999, overflow: "hidden" },
  storyHead: { flexDirection: "row", alignItems: "center", gap: 6 },
  levelPill: { fontSize: 10, color: "#fff", paddingHorizontal: 6, paddingVertical: 1, borderRadius: 999, overflow: "hidden" },
  hl: { fontWeight: "700", backgroundColor: colors.saffronSoft },
  reviewRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  tick: { width: 14, height: 14, borderRadius: 7, borderWidth: 1.5, borderColor: "#2A151340", alignItems: "center", justifyContent: "center" },
  tickDone: { backgroundColor: colors.success, borderColor: colors.success },
  tickMark: { color: "#fff", fontSize: 9, fontWeight: "800", lineHeight: 11 },
  wrong: { color: "#DC2626", textDecorationLine: "line-through" },
  right: { color: "#15803D", fontWeight: "700" },
  feedback: { marginTop: 6, fontSize: 11, lineHeight: 15, color: "#14532D", backgroundColor: "#F0FDF4", borderRadius: 8, paddingHorizontal: 7, paddingVertical: 4, overflow: "hidden" },
  verbRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  verbOk: { fontSize: 13, fontWeight: "700", color: "#14532D", borderWidth: 2, borderColor: "#16A34A", backgroundColor: "#F0FDF4", borderRadius: 6, paddingHorizontal: 5, overflow: "hidden" },
  verbBlank: { width: 56, fontSize: 13, color: "#2A15134D", borderWidth: 2, borderStyle: "dashed", borderColor: "#2A151340", borderRadius: 6, paddingHorizontal: 5 },
});
