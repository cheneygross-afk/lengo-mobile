// Synced from cheneygross-afk/lengo:src/lib/lessons/en/finish.ts by scripts/sync-content.mjs -- edit it there, not here.
// The frame every served lesson of the English course for Spanish speakers
// gets (Claude's unit audits with Ricardo Torres's rubric, 2026-12-04;
// analysis in the project's Claude Docs, "English course: analysis before
// the revamp"). The Chinese, Japanese and Korean courses have the same
// frame (zh/finish.ts, ja/finish.ts, ko/finish.ts). Nothing here writes new
// teaching or changes how answers are checked: it reuses what each lesson
// already says.
//
// - A goal on every lesson, in Spanish (the screen says «Al final de esta
//   lección podrás ...»): hand-written ones (fixes.ts) first, then the
//   summary when it reads as one, then one from the lesson's title.
// - One question in five is heard (up to 4 of 20): «¿Qué significa?» with
//   a one-feature twin among the options, and dictation, made from the
//   lesson's own sentences.
// - One question in five is spoken (up to 4 of 20): sentences the lesson
//   asks the learner to write in English, said out loud instead.
// - A warm-up of two or three questions from earlier units opens each new
//   topic after a level's first unit.
// - Latin American Spanish in the instructions («¿Qué oíste?»), teaching
//   cards of at most 300 characters.
// The English that is taught is left as written: the course teaches
// American English and names British forms where a lesson is about them.
import type { DictationExercise, Exercise, Lesson, LessonSection, ListenChooseExercise, SpeakExercise } from "../types";
import { isListening, listenTarget, spanishTwins } from "../listening";
import { speakTarget } from "../speaking";
import { stageOf } from "../lessonFlow";
import { MAX_LESSON_QUESTIONS } from "../questionCap";
import { splitCard } from "../cards";
import { EN_GOALS, EN_LESSON_FIXES } from "./fixes";

/** Lessons written in Spanish (the first two levels); from Intermediate they are in English. */
export const inSpanish = (l: Pick<Lesson, "level">) => /^EN-A[12]$/.test(l.level);

const norm = (t: string) => t.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, "").replace(/\s+/g, " ").trim();
const all = (l: Lesson): Exercise[] => [...l.sections.flatMap((s) => s.checkpoint ?? []), ...l.exercises];
const wordCount = (t: string) => t.trim().split(/\s+/).length;
const SPANISH = /[ñáéíóú¿¡]/i;

function hash(t: string): number {
  let h = 2166136261;
  for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 16777619);
  return h >>> 0;
}
function place<T>(right: T, others: T[], key: string): { options: T[]; correctIndex: number } {
  const at = hash(key) % (others.length + 1);
  const options = [...others];
  options.splice(at, 0, right);
  return { options, correctIndex: at };
}

// ------------------------------------------------- Latin American Spanish

const LATAM: [RegExp, string][] = [
  [/¿Qué significa lo que has oído\?/g, "¿Qué significa lo que oíste?"],
  [/\bHas oído\b/g, "Oíste"],
  [/\bhas oído\b/g, "oíste"],
  [/\bHas escuchado\b/g, "Escuchaste"],
  [/\bhas escuchado\b/g, "escuchaste"],
  [/«ustedes» y «vosotros»/g, "y «ustedes»"],
  [/, «ustedes» y «vosotros»/g, " y «ustedes»"],
];
/** Spanish instructions as Latin America says them. English inside "double quotes" is not touched. */
export function latam(t: string): string {
  if (!t) return t;
  return t
    .split(/("[^"]*")/)
    .map((part, i) => (i % 2 === 1 ? part : LATAM.reduce((acc, [re, to]) => acc.replace(re, to), part)))
    .join("");
}
const partEs = (t: string) => t.replace(/,? Part (\d+) of (\d+)$/, ", parte $1 de $2");

// ---------------------------------------------------------------- goals

// «Podrás saludar» and the other futures a summary opens with, as the infinitive the screen's lead needs.
const FUTURE: Record<string, string> = { Dirás: "decir", Harás: "hacer", Podrás: "", Sabrás: "saber", Tendrás: "tener", Pondrás: "poner" };
const lowerFirst = (s: string) => (/^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]/.test(s) && !/^(I|English|American|British|Spanish)\b/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
const firstSentence = (s: string) => (s.match(/^.+?[.!?](?=\s|$)/)?.[0] ?? s).trim();
const KIND_ES = /^(Entrenamiento|Práctica extra|Práctica|Red de palabras|Caza de errores|Prueba de dominio|Desafío[^:]*|Contraste|Repaso en espiral|Repaso|Palabras clave|Supervivencia|Circuito acumulativo|Escribir en la práctica):\s*/i;
const KIND_EN = /^([A-Z][A-Za-z-]*(?: [A-Za-z-]+){0,3}):\s*(?=\S)/;
const DRILL = /^(Entrenamiento|Práctica|Prueba|Desafío|Repaso|Circuito|Drill|Extra Practice|Mastery [Cc]heck|Spiral [Rr]eview|Themed Review|Quick-fire|Review|Transform|Advanced (Challenge|Review)|Independence Challenge)/;

function plainTitle(t: string): string {
  return t.replace(/,? (Part|parte) \d+ (of|de) \d+/i, "").replace(KIND_ES, "").trim();
}

/** The goal a lesson shows after «Al final de esta lección podrás». */
export function enGoalFor(l: Lesson, unitTitle: string, unitNo: number): string | undefined {
  const own = EN_GOALS[l.slug];
  if (own) return own;
  if (l.goal) return undefined;
  if (l.unitReview) return `demostrar que puedes usar lo que enseñó la unidad ${unitNo}: elegir, escribir, entender y decir en voz alta.`;
  if (inSpanish(l)) {
    const s = firstSentence((l.summary ?? "").trim()).replace(/[.]$/, "");
    const m = s.match(/^(\p{Lu}\p{L}+ás)\s+(.+)$/u);
    if (m && s.length <= 240) {
      const inf = m[1] in FUTURE ? FUTURE[m[1]] : m[1].slice(0, -2).toLowerCase();
      return `${inf ? inf + " " : ""}${m[2]}.`;
    }
    const topic = lowerFirst(plainTitle(l.title));
    return DRILL.test(l.title) ? `usar sin ayuda, de elegir la forma correcta a escribir frases enteras: ${topic}.` : `usar en tus propias frases en inglés: ${topic}.`;
  }
  const topic = plainTitle(l.title).replace(KIND_EN, "").trim() || plainTitle(l.title);
  return DRILL.test(l.title) ? `usar sin ayuda, de elegir la forma correcta a escribir frases enteras: "${topic}".` : `usar en tus propias frases en inglés: "${topic}".`;
}

// ---------------------------------------------------------------- listening

type Src = { en: string; es?: string; key: string };

// Sentences a learner can't fairly hear and type or say: blanks, slashes, digits, wrong forms marked *, notes in brackets.
const AVOID = /[_/[\]→=…*\d()~|:;«»]|\.\.\.|--|—/;
const sentence = (en: string) => /^["']?[A-Z]/.test(en) && /[.!?]["']?$/.test(en) && !SPANISH.test(en) && !AVOID.test(en);
const meaningOf = (es: string | undefined) => {
  const m = es?.replace(/\s*\([^)]*\)/g, "").replace(/[[\]]/g, "").trim();
  return m && !/[/*=→]/.test(m) && m.length <= 110 ? m : undefined;
};
const PLAIN = /^(Traduce al inglés\.|Translate into English\.)$/;

function fromExercise(e: Exercise): Src | null {
  if (e.type === "translate" && e.direction === "es-en" && PLAIN.test(e.prompt ?? "")) return { en: e.answer.trim(), es: meaningOf(e.source), key: norm(e.answer) };
  if (e.type === "fill-blank" && e.sentence.split("___").length === 2 && e.en && !/\(/.test(e.sentence)) {
    const en = e.sentence.replace("___", e.answer).trim();
    return { en, es: meaningOf(e.en), key: norm(en) };
  }
  return null;
}

function sources(l: Lesson): Src[] {
  const ex: Src[] = [];
  for (const s of l.sections) for (const e of s.examples ?? []) ex.push({ en: e.es.trim(), es: meaningOf(e.en), key: norm(e.es) });
  const fromItems = all(l).map(fromExercise).filter((x): x is Src => !!x);
  const out: Src[] = [];
  const keys = new Set<string>();
  for (const s of [...ex, ...fromItems]) {
    if (keys.has(s.key) || !sentence(s.en) || wordCount(s.en) < 3 || wordCount(s.en) > 14) continue;
    keys.add(s.key);
    out.push(s);
  }
  return out;
}

const q = (t: string) => `"${t.trim().replace(/[.]$/, "")}"`;
const overlap = (a: string, b: string) => {
  const A = new Set(a.toLowerCase().split(/\P{L}+/u)), B = new Set(b.toLowerCase().split(/\P{L}+/u));
  let n = 0;
  for (const x of A) if (B.has(x)) n++;
  return n / Math.max(1, new Set([...A, ...B]).size);
};
const heardNote = (l: Lesson, s: Src) => (inSpanish(l) ? `Oíste: ${q(s.en)}${s.es ? ` («${s.es.replace(/[.]$/, "")}»)` : ""}.` : `You heard: ${q(s.en)}${s.es ? ` («${s.es.replace(/[.]$/, "")}»)` : ""}.`);

function meaningItem(l: Lesson, s: Src, pool: Src[]): ListenChooseExercise | null {
  if (!s.es) return null;
  const seen = new Set([norm(s.es)]);
  const others: string[] = [];
  for (const t of spanishTwins(s.es)) if (!seen.has(norm(t))) { seen.add(norm(t)); others.push(t); }
  if (!others.length) return null;
  const ranked = pool.filter((p) => p.es && p.key !== s.key).sort((a, b) => overlap(b.es!, s.es!) - overlap(a.es!, s.es!) || hash(a.key) - hash(b.key));
  for (const p of ranked) {
    if (others.length === 3) break;
    if (seen.has(norm(p.es!))) continue;
    seen.add(norm(p.es!));
    others.push(p.es!);
  }
  if (others.length < 3) return null;
  return { type: "listen-choose", audio: s.en, question: inSpanish(l) ? "¿Qué significa?" : "What does it mean?", ...place(s.es, others.slice(0, 3), s.key), explanation: heardNote(l, s) };
}

const dictationItem = (l: Lesson, s: Src): DictationExercise => ({ type: "dictation", audio: s.en, explanation: heardNote(l, s) });

const skipsFrame = (l: Lesson) => !!l.unitReview;

function withHeard(l: Lesson): Lesson {
  if (skipsFrame(l)) return l;
  const items = all(l);
  const have = items.filter(isListening).length;
  const saidNow = items.filter((e) => e.type === "speak").length;
  const finalCount = (k: number) => items.length + k + Math.max(0, speakTarget(Math.min(20, items.length + k)) - saidNow);
  let need = 0;
  while (need < 6 && have + need < listenTarget(Math.min(20, finalCount(need)))) need++;
  if (need <= 0) return l;
  const spoken = new Set(items.flatMap((e) => (e.type === "speak" ? [norm(e.text)] : [])));
  const already = new Set(items.flatMap((e) => (isListening(e) ? [norm((e as DictationExercise | ListenChooseExercise).audio)] : [])));
  const pool = sources(l);
  const fresh = pool.filter((s) => !spoken.has(s.key) && !already.has(s.key));
  const added: Exercise[] = [];
  let turn = hash(l.slug) % 2;
  for (const s of fresh) {
    if (need <= 0) break;
    added.push(turn % 2 === 0 ? meaningItem(l, s, pool) ?? dictationItem(l, s) : dictationItem(l, s));
    turn++;
    need--;
  }
  if (!added.length) return l;
  return { ...l, exercises: [...l.exercises, ...added.map((e, i) => ({ ...e, meta: { ...e.meta, from: `${l.slug}#heard-${i + 1}` } }))] };
}

// --------------------------------------------------------------- speaking

function withSpoken(l: Lesson): Lesson {
  if (skipsFrame(l)) return l;
  const items = all(l);
  const spoken = new Set(items.flatMap((e) => (e.type === "speak" ? [norm(e.text)] : [])));
  const heard = new Set(items.flatMap((e) => (isListening(e) ? [norm((e as DictationExercise).audio)] : [])));
  let need = 0;
  while (need < 6 && spoken.size + need < speakTarget(Math.min(20, items.length + need))) need++;
  if (need <= 0) return l;
  const es = inSpanish(l);
  const added: SpeakExercise[] = [];
  for (const e of [...items].reverse()) {
    if (need <= 0) break;
    if (e.type !== "translate" || e.direction !== "es-en" || !PLAIN.test(e.prompt ?? "")) continue;
    if (!sentence(e.answer) || wordCount(e.answer) < 2 || wordCount(e.answer) > 14 || /[«»"]/.test(e.source)) continue;
    const k = norm(e.answer);
    if (spoken.has(k) || heard.has(k)) continue;
    spoken.add(k);
    added.push({
      type: "speak",
      text: e.answer,
      prompt: es ? `Dilo en inglés: «${e.source.replace(/[.]$/, "")}»` : `Say it in English: «${e.source.replace(/[.]$/, "")}»`,
      ...(e.altAnswers?.length ? { altAnswers: e.altAnswers } : {}),
      explanation: `${es ? "Una forma de decirlo" : "One way to say it"}: ${q(e.answer)}. ${e.explanation ?? ""}`.trim(),
    });
    need--;
  }
  // Still short: the lesson's own sentences (its examples first), read aloud.
  for (const s of sources(l)) {
    if (need <= 0) break;
    if (spoken.has(s.key) || heard.has(s.key)) continue;
    spoken.add(s.key);
    added.push({ type: "speak", text: s.en, explanation: `${q(s.en)}${s.es ? ` («${s.es.replace(/[.]$/, "")}»)` : ""}. ${es ? "Escucha otra vez el modelo e imita su ritmo." : "Listen to the model again and copy its rhythm."}` });
    need--;
  }
  return added.length ? { ...l, exercises: [...l.exercises, ...added.map((e, i) => ({ ...e, meta: { from: `${l.slug}#said-${i + 1}` } }))] } : l;
}

// ---------------------------------------------------------------- warm-up

export const WARM_UP_ES = "Calentamiento: de unidades anteriores";
export const WARM_UP_EN = "Warm-up: from earlier units";
const NEEDS_ITS_LESSON =
  /dialogue|exchange|passage|the text|the story|the scene|above|the notes|the message|the email|this lesson|the card|the table|the notice|the article|the letter|the conversation|the speaker|you heard|listen|listed|according to|the sign|diálogo|el texto|la historia|arriba|el mensaje|el correo|esta lección|la tabla|según|escucha|oíste|la conversación|el anuncio|la carta/i;
const textOf = (e: Exercise) => ("prompt" in e && e.prompt ? e.prompt : "") + " " + ("question" in e && e.question ? e.question : "") + " " + ("instructions" in e ? e.instructions : "");
const travels = (e: Exercise) =>
  !NEEDS_ITS_LESSON.test(textOf(e)) &&
  ((e.type === "fill-blank" && !!e.en) || (e.type === "word-order" && e.words.length >= 4) || (e.type === "translate" && e.direction === "es-en" && PLAIN.test(e.prompt ?? "")));
/** A lesson that opens a new topic: not a practice, review or second part. */
const opensTopic = (l: Lesson) => !l.optional && !l.unitReview && !/,? (Part|parte) [2-9] (of|de) \d+/.test(l.title) && !/^[^:]{3,40}:\s/.test(l.title);

function warmUp(prior: Lesson[][], slug: string): Exercise[] {
  const out: Exercise[] = [];
  [1, 2, 4].forEach((b, k) => {
    const unit = prior[prior.length - b];
    if (!unit?.length) return;
    const pool = unit.flatMap((l) => l.exercises.map((e, i) => ({ e, from: `${l.slug}#${i}` }))).filter((x) => travels(x.e));
    if (!pool.length) return;
    const want = k === 0 ? pool.filter((x) => x.e.type === "translate") : pool.filter((x) => x.e.type !== "translate");
    const from = want.length ? want : pool;
    const pick = from[hash(slug + b) % from.length];
    out.push({ ...pick.e, meta: { ...pick.e.meta, from: pick.e.meta?.from ?? pick.from, section: undefined } });
  });
  return out;
}

// ------------------------------------------------------- text of the lesson

function tidyLesson(l: Lesson): Lesson {
  const es = inSpanish(l);
  const t = (s: string) => (es ? latam(s) : s);
  const ex = (e: Exercise): Exercise => {
    if (!es) return e;
    const o: Record<string, unknown> = { ...e };
    for (const k of ["question", "prompt", "explanation", "instructions", "hint", "tip"]) if (typeof o[k] === "string") o[k] = latam(o[k] as string);
    return o as Exercise;
  };
  const sec = (s: LessonSection): LessonSection => ({
    ...s,
    heading: t(s.heading),
    body: s.body.map(t).flatMap(splitCard),
    ...(s.checkpoint ? { checkpoint: s.checkpoint.map(ex) } : {}),
  });
  return { ...l, title: es ? partEs(l.title) : l.title, summary: t(l.summary), sections: l.sections.map(sec), exercises: l.exercises.map(ex) };
}

// The frame never splits a lesson. Recognition questions make room, latest
// first; then the frame's own added ones; then the warm-up.
function fitParts(l: Lesson, before: Set<Exercise>, authored: number): Lesson {
  const limit = Math.max(MAX_LESSON_QUESTIONS - 1, authored);
  let over = all(l).length - limit;
  if (over <= 0) return l;
  const spare = l.exercises
    .map((e, i) => ({ e, i }))
    .filter(({ e }) => before.has(e) && stageOf(e) === "crawl" && !isListening(e))
    .sort((a, b) => b.i - a.i);
  const drop = new Set<Exercise>();
  for (const { e } of spare) {
    if (over <= 0) break;
    drop.add(e);
    over--;
  }
  for (const e of [...l.exercises].reverse()) {
    if (over <= 0) break;
    if (before.has(e) || drop.has(e)) continue;
    drop.add(e);
    over--;
  }
  return { ...l, exercises: l.exercises.filter((e) => !drop.has(e)) };
}

// ------------------------------------------------------------------ finish

/** One lesson with the frame added. `prior` holds the lessons of the
 * level's earlier units, one array per unit. */
export function finishEnglishLesson(l: Lesson, unitTitle: string, unitNo: number, prior: Lesson[][]): Lesson {
  const fix = EN_LESSON_FIXES[l.slug];
  if (fix) l = fix(l);
  l = tidyLesson(l);
  const goal = enGoalFor(l, unitTitle, unitNo);
  if (goal) l = { ...l, goal: goal.replace(/\s+/g, " ").replace(/([?!])("?)\.$/, "$1$2") };
  const authored = all(l).length;
  if (opensTopic(l) && prior.length) {
    const w = warmUp(prior, l.slug);
    const es = inSpanish(l);
    if (w.length >= 2)
      l = {
        ...l,
        sections: [
          {
            heading: es ? WARM_UP_ES : WARM_UP_EN,
            body: [es ? `${w.length === 3 ? "Tres" : "Dos"} preguntas rápidas de unidades anteriores antes de la idea nueva.` : `${w.length === 3 ? "Three" : "Two"} quick questions from earlier units before the new idea.`],
            checkpoint: w,
          },
          ...l.sections,
        ],
      };
  }
  const before = new Set(all(l));
  const done = fitParts(withSpoken(withHeard(l)), before, authored);
  // Marked so the 20-question pick (practiceCap.ts) keeps the heard and said items.
  return skipsFrame(done) ? done : { ...done, heard: true, spoken: true };
}
