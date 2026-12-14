// Synced from cheneygross-afk/lengo:src/lib/lessons/zh/patch.ts by scripts/sync-content.mjs -- edit it there, not here.
// Small helpers for the unit-audit content fixes (fixes/*.ts). Each returns
// a function from lesson to lesson; `fix(...)` chains them. Items are found
// by a piece of their text (question, prompt, sentence, source, audio or
// spoken text), so a fix keeps working if items move.
import type { DictationExercise, Exercise, FillBlankExercise, Lesson, LessonSection, LessonTable, ListenChooseExercise, MatchingExercise, MultipleChoiceExercise, SpeakExercise, TranslateExercise, WordOrderExercise } from "../types";

export type Op = (l: Lesson) => Lesson;

export const fix = (...ops: Op[]): Op => (l) => ops.reduce((acc, op) => op(acc), l);

const textOf = (e: Exercise): string => {
  const o = e as Record<string, unknown>;
  return ["question", "prompt", "sentence", "source", "audio", "text", "instructions"].map((k) => (typeof o[k] === "string" ? (o[k] as string) : "")).join(" | ");
};

export type Match = string | RegExp | ((e: Exercise) => boolean);
const hit = (e: Exercise, match: Match) => (typeof match === "string" ? textOf(e).includes(match) : typeof match === "function" ? match(e) : match.test(textOf(e)));
/** The item whose audio is exactly this (a listening item). */
export const heard = (zh: string, q?: string) => (e: Exercise) => "audio" in e && e.audio === zh && (!q || textOf(e).includes(q));
/** The speaking item that says exactly this. */
export const spoken = (zh: string) => (e: Exercise) => e.type === "speak" && e.text === zh;

/** Change (or drop, by returning null) every item whose text contains `match`. Throws if none does. */
export const edit = (match: Match, f: (e: Exercise) => Exercise | null): Op => (l) => {
  let n = 0;
  const go = (list: Exercise[]) =>
    list.flatMap((e) => {
      if (!hit(e, match)) return [e];
      n++;
      const r = f(e);
      return r ? [{ ...r, ...(e.meta && !r.meta ? { meta: e.meta } : {}) } as Exercise] : [];
    });
  const out: Lesson = { ...l, sections: l.sections.map((s) => (s.checkpoint ? { ...s, checkpoint: go(s.checkpoint) } : s)), exercises: go(l.exercises) };
  if (!n) throw new Error(`zh fix: no item in ${l.slug} matches ${String(match)}`);
  return out;
};

export const drop = (match: Match): Op => edit(match, () => null);
export const swap = (match: Match, to: Exercise): Op => edit(match, () => to);
export const set = (match: Match, fields: Record<string, unknown>): Op => edit(match, (e) => ({ ...e, ...fields }) as Exercise);

/** Add wrong options to a choice item (the right answer keeps its place). */
export const addOptions = (match: Match, extra: string[]): Op =>
  edit(match, (e) => {
    if (e.type !== "multiple-choice" && e.type !== "listen-choose") throw new Error("addOptions: not a choice item");
    const c = e as MultipleChoiceExercise | ListenChooseExercise;
    return { ...c, options: [...c.options, ...extra] };
  });

const sec = (l: Lesson, heading: string, f: (s: LessonSection) => LessonSection): Lesson => {
  let n = 0;
  const sections = l.sections.map((s) => (s.heading.startsWith(heading) ? (n++, f(s)) : s));
  if (!n) throw new Error(`zh fix: no section "${heading}" in ${l.slug}`);
  return { ...l, sections };
};

/** Add tables to the section whose heading starts with `heading`. */
export const table = (heading: string, ...tables: LessonTable[]): Op => (l) => sec(l, heading, (s) => ({ ...s, tables: [...(s.tables ?? []), ...tables] }));

/** Replace teaching card `i` (0-based) of a section. */
export const card = (heading: string, i: number, text: string): Op => (l) =>
  sec(l, heading, (s) => {
    if (i >= s.body.length) throw new Error(`zh fix: no card ${i} in "${heading}" of ${l.slug}`);
    return { ...s, body: s.body.map((b, j) => (j === i ? text : b)) };
  });

export const lesson = (fields: Partial<Lesson>): Op => (l) => ({ ...l, ...fields });

/** A unit check written for the audit: new questions in place of the copied ones. */
export const unitCheck = (intro: string[], items: Exercise[], tables: LessonTable[] = []): Op => (l) => ({
  ...l,
  sections: [{ heading: l.sections[0]?.heading ?? "The unit in one page", body: intro, ...(tables.length ? { tables } : {}) }],
  // The unit's free-writing task stays (it is the check's last step).
  exercises: [...items, ...[...l.sections.flatMap((s) => s.checkpoint ?? []), ...l.exercises].filter((e) => e.type === "write")],
});

/** Append practice items. */
export const addItems = (...items: Exercise[]): Op => (l) => ({ ...l, exercises: [...l.exercises, ...items] });

// ----- item builders (short forms for the fix files)

export const mc = (question: string, options: string[], explanation: string, correctIndex = 0): MultipleChoiceExercise => ({ type: "multiple-choice", question, options, correctIndex, explanation });
export const hear = (audio: string, question: string, options: string[], explanation: string, correctIndex = 0): ListenChooseExercise => ({ type: "listen-choose", audio, question, options, correctIndex, explanation });
export const say = (text: string, explanation: string, prompt?: string, tip?: string): SpeakExercise => ({ type: "speak", text, explanation, ...(prompt ? { prompt } : {}), ...(tip ? { tip } : {}) });
export const tbl = (caption: string, head: string[], rows: string[][], note?: string): LessonTable => ({ caption, head, rows, ...(note ? { note } : {}) });
export const tr = (source: string, answer: string, alts: string[], explanation: string, prompt = "Say it in Chinese (characters or pinyin)."): TranslateExercise => ({ type: "translate", direction: "en-es", prompt, source, answer, altAnswers: alts, explanation });
export const fb = (sentence: string, answer: string, alts: string[], explanation: string, prompt = "Complete (characters or pinyin)."): FillBlankExercise => ({ type: "fill-blank", prompt, sentence, answer, altAnswers: alts, explanation });
export const wo = (words: string[], translation: string, explanation: string, prompt = "Put the words in order."): WordOrderExercise => ({ type: "word-order", prompt, words, translation, explanation });
export const pairs = (instructions: string, p: [string, string][], explanation: string): MatchingExercise => ({ type: "matching", instructions, pairs: p.map(([left, right]) => ({ left, right })), explanation });
export const dict = (audio: string, alts: string[], explanation: string): DictationExercise => ({ type: "dictation", audio, altAnswers: alts, explanation });
