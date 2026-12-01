// A second opinion on a typed Spanish or Chinese answer the grader
// (grading.ts, zh/pinyin.ts) marked wrong. The grader only knows the answers written into the lesson, so a
// different but equally correct answer ("Tengo veinte años" for "Yo tengo
// 20 años", another word order, a synonym) used to be rejected. Now, before
// a typed answer is marked wrong, Claude is asked whether it is right
// (POST /api/check-answer). Only the meaning and the grammar count, never
// punctuation or capitals (user rule, 2026-11-26).
//
// Chinese (2026-12-01, from a learner's feedback): the same check runs on the
// Chinese course, and when the answer is still wrong its note says what is
// off in what the learner typed, so the feedback is about their sentence and
// not only the lesson's model answer.
//
// The website (lengo) and the mobile app (lengo-mobile) keep identical
// copies of this file at the same path.
import type { Exercise } from "./lessons/types";

export type AnswerCheckRequest = {
  /** The course language: "es" (Spanish, the default) or "zh" (Chinese). */
  lang?: "es" | "zh";
  /** "translate" (a sentence to write in Spanish or English) or "fill-blank". */
  kind: "translate" | "fill-blank";
  /** The instruction on the card ("Write it in Spanish."). */
  prompt: string;
  /** Translate: the sentence to translate or change. Fill-blank: the sentence with the blank. */
  source: string;
  /** Fill-blank: the English meaning or hint shown, if any. */
  hint?: string;
  /** "en-es" (answer in Spanish), "es-en" (answer in English). */
  direction: "en-es" | "es-en";
  /** The answers the lesson accepts. */
  answers: string[];
  /** What the learner typed. */
  typed: string;
  /** "A1" ... "C2". */
  level: string;
};

export type AnswerCheckResult = { correct: boolean; note?: string };

const MAX = 400;

/** The request for an exercise and what was typed, or null if this kind of
 * item isn't one Claude should judge. Only Spanish-course items: a "Correct
 * the punctuation" task is about the very marks Claude ignores, and
 * dictation is about writing exactly what was heard. */
export function answerCheckRequest(exercise: Exercise, typed: string, lang: string, level: string): AnswerCheckRequest | null {
  const course = lang.startsWith("es") ? "es" : lang.startsWith("zh") ? "zh" : null;
  if (!course || !typed.trim() || typed.length > MAX) return null;
  const tag = course === "zh" ? { lang: "zh" as const } : {};
  // Chinese lesson levels read "ZH-B1"; the check wants the plain level.
  level = level.match(/[ABC][12]/)?.[0] ?? level;
  if (exercise.type === "translate") {
    if (exercise.source && isMarksTask(exercise.source, [exercise.answer, ...(exercise.altAnswers ?? [])])) return null;
    return {
      ...tag,
      kind: "translate",
      prompt: exercise.prompt,
      source: exercise.source,
      direction: exercise.direction === "es-en" ? "es-en" : "en-es",
      answers: [exercise.answer, ...(exercise.altAnswers ?? [])],
      typed: typed.trim(),
      level,
    };
  }
  if (exercise.type === "fill-blank") {
    return {
      ...tag,
      kind: "fill-blank",
      prompt: exercise.prompt,
      source: exercise.sentence,
      hint: [exercise.en, exercise.hint].filter(Boolean).join(" · ") || undefined,
      direction: "en-es",
      answers: [exercise.answer, ...(exercise.altAnswers ?? [])],
      typed: typed.trim(),
      level,
    };
  }
  return null;
}

// The source and an answer differ only in punctuation or capitals: the task
// is to fix those, so they matter.
function isMarksTask(source: string, answers: string[]): boolean {
  const letters = (s: string) => s.normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  return answers.some((a) => a.trim() !== source.trim() && letters(a) === letters(source));
}

export function parseAnswerCheckRequest(raw: unknown): AnswerCheckRequest | string {
  if (!raw || typeof raw !== "object") return "Bad request.";
  const r = raw as Record<string, unknown>;
  const str = (v: unknown) => (typeof v === "string" ? v.slice(0, MAX) : "");
  const kind = r.kind === "fill-blank" ? "fill-blank" : r.kind === "translate" ? "translate" : null;
  const answers = Array.isArray(r.answers) ? r.answers.filter((a): a is string => typeof a === "string").slice(0, 12).map((a) => a.slice(0, MAX)) : [];
  const typed = str(r.typed).trim();
  if (!kind || !answers.length || !typed) return "Bad request.";
  return {
    ...(r.lang === "zh" ? { lang: "zh" as const } : {}),
    kind,
    prompt: str(r.prompt),
    source: str(r.source),
    hint: str(r.hint) || undefined,
    direction: r.direction === "es-en" ? "es-en" : "en-es",
    answers,
    typed,
    level: /^[ABC][12]$/.test(str(r.level)) ? str(r.level) : "A1",
  };
}

export const ANSWER_CHECK_SCHEMA = {
  type: "object",
  properties: {
    correct: { type: "boolean" },
    note: { type: "string" },
  },
  required: ["correct", "note"],
  additionalProperties: false,
};

export const ANSWER_CHECK_SYSTEM = `You mark one answer in a Spanish course for English speakers. The learner typed an answer the course's answer key does not list. Decide whether a fair Spanish teacher would accept it.

Accept it (correct: true) when it says the same thing as the task asks and its grammar and spelling are right, even if it differs from the key in:
- punctuation, capital letters, spacing, opening ¿ or ¡, quotes or dashes (never mark these);
- word choice (a synonym, another common way to say it), word order, or a subject pronoun added or left out;
- tú, usted or ustedes where the English "you" doesn't say which; vosotros is correct Spanish too;
- standard Latin American or Spain vocabulary;
- numbers written as digits or words, unless the task is to write the number in words;
- contractions or no contractions (English answers), British or American spelling.

Reject it (correct: false) when:
- the meaning differs from the task (another tense, person, number, gender, a missing or extra idea);
- it doesn't use the form or structure the instruction asks for, or the grammar point the fill-in sentence clearly tests (if the key uses the subjunctive because the sentence needs it, the indicative is wrong);
- it has a grammar or spelling mistake, including a missing or wrong accent mark that makes another word (esta for está, hablo for habló, tu for tú);
- for a fill-in: the completed sentence is wrong, unnatural, or doesn't match the English meaning or hint given.

note: when correct, at most 12 plain English words, e.g. "Also correct." or "Also correct: another common way to say it." When not correct, at most 20 plain English words saying what is off, with no grammar jargon. Never mention the answer key.`;

export const ANSWER_CHECK_SYSTEM_ZH = `You mark one answer in a Mandarin Chinese course for English speakers (simplified characters). The learner typed an answer the course's answer key does not list. Decide whether a fair Chinese teacher would accept it, and say what is wrong when it isn't.

The learner may type characters or pinyin (tone marks or tone numbers). Judge pinyin the same way as characters; wrong tones in pinyin are a mistake.

Accept it (correct: true) when it says what the task asks and is correct, natural Mandarin, even if it differs from the key in:
- punctuation, spaces or full-width marks (never mark these);
- word choice (a synonym, another common way to say it) or a natural word order;
- small words that are optional here: 一 before a measure word (个, 本, 杯 ...), a subject pronoun, 的 between close words, a sentence-final 了 or 吧 that doesn't change the meaning;
- 你 or 您 when the task doesn't ask for the polite form; 中文 or 汉语; 两 or 二 only where both are correct;
- numbers as digits or characters, unless the task is to write them in characters;
- contractions or British spelling in English answers.

Reject it (correct: false) when:
- the meaning differs from the task (an idea missing or added, another person, negation, time or number);
- it doesn't use the word, pattern or form the instruction or the fill-in sentence clearly tests;
- it has a grammar mistake (word order, a wrong or missing measure word, 不 where 没 is needed, a missing 是 or a 是 that can't be there);
- it uses a wrong character, even one that sounds the same;
- for a fill-in: the completed sentence is wrong, unnatural, or doesn't match the English meaning given.

note: when correct, at most 12 plain English words, e.g. "Also correct: 一 is optional here." When not correct, at most 25 plain English words about the learner's own answer: quote the exact part that is wrong (in Chinese) and say what it should be or why. Don't comment on parts they got right. No grammar jargon. Never mention the answer key.`;

export function answerCheckMessage(r: AnswerCheckRequest): string {
  const lines = [
    `Level: ${r.level}`,
    `Task type: ${r.kind === "fill-blank" ? "fill in the blank (the learner types only what goes in ___)" : r.direction === "es-en" ? "write it in English" : r.lang === "zh" ? "write it in Chinese" : "write it in Spanish"}`,
    r.prompt && `Instruction: ${r.prompt}`,
    r.source && `${r.kind === "fill-blank" ? "Sentence" : "Given"}: ${r.source}`,
    r.hint && `Meaning or hint shown: ${r.hint}`,
    `Answer key: ${r.answers.map((a) => `«${a}»`).join(" or ")}`,
    `Learner's answer: «${r.typed}»`,
  ];
  return lines.filter(Boolean).join("\n");
}

export function parseAnswerCheck(text: string): AnswerCheckResult | null {
  try {
    const v = JSON.parse(text) as { correct?: unknown; note?: unknown };
    if (typeof v.correct !== "boolean") return null;
    const note = typeof v.note === "string" ? v.note.trim().slice(0, 200) : "";
    return { correct: v.correct, note: note || undefined };
  } catch {
    return null;
  }
}
