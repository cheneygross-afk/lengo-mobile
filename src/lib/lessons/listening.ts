// Synced from cheneygross-afk/lengo:src/lib/lessons/listening.ts by scripts/sync-content.mjs -- edit it there, not here.
import type { DictationExercise, Exercise, Lesson, ListenChooseExercise } from "./types";
import { familyOf, keepsAuthoredOrder, stageOf } from "./lessonFlow";
import { MAX_LESSON_QUESTIONS } from "./questionCap";
import { englishSource, fromEnglish, roundRobin, speakTarget, speaksSpanish, type Source } from "./speaking";
import { stripNote } from "./unit-reviews";

// Listening in every lesson of the new Spanish course (owner request,
// 2026-11-24, after the gap review found that only about 1 in 100 lesson
// questions was heard).
//
// The rule, the same as speaking's (speaking.ts): of the (at most 20)
// questions a lesson asks, one in five is heard and not read -- 4 of 20,
// never fewer than one in a lesson with 3 or more questions. The Spanish is
// played and its text stays hidden until the learner answers.
//
// The items are made from the lesson's own sentences (teaching examples
// first, then practice the 20-question cap leaves out, then the rest), so
// learners hear exactly what the lesson teaches. Never a sentence the
// lesson already has the learner say out loud. Two kinds take turns:
//   - Beginner to Intermediate: "What does it mean?" (pick the English
//     meaning of what you heard) and dictation (type what you hear).
//   - Upper Intermediate and up, in Spanish only: "Which sentence did you
//     hear?" (the other options are the lesson's most similar sentences)
//     and dictation.
// capLesson (practiceCap.ts) keeps them in the 20 by leaving out
// recognition questions (multiple choice, matching), which become the
// lesson's keep-practicing questions: the lesson never gets longer.

export const MAX_LISTEN = 4;

/** Heard questions a lesson of `questions` questions asks (same as speaking). */
export const listenTarget = (questions: number) => Math.min(MAX_LISTEN, speakTarget(questions));

export const isListening = (e: Exercise) => e.type === "listen-choose" || e.type === "dictation";

// Nothing a Latin America learner must never produce or hear as the model
// (vosotros forms, "coger"), and nothing a dictation can't grade fairly.
const AVOID =
  /(?<!\p{L})(vosotros|vosotras|os|sois|estáis|habéis|tenéis|vais|coger|cojo|coge|cogí|cogió|\p{L}+(?:áis|éis))(?!\p{L})|\d|[_/[\]→=…*]|\.\.\./iu;

const norm = (t: string) => t.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, "").replace(/\s+/g, " ").trim();
const wordsOf = (t: string) => new Set(norm(t).split(" ").filter(Boolean));


// One-feature twins of a sentence (Claude's audit method v2, from Ricardo
// Torres's Unit 1 audit): the wrong options of a heard question differ from
// what was said by one thing the lesson teaches -- yes or no, now or then --
// so the learner has to catch the whole sentence, not one word in it.
const ES_TENSE: Record<string, string> = {
  es: "era", era: "es", son: "eran", eran: "son", está: "estaba", estaba: "está", están: "estaban", estaban: "están",
  hay: "había", había: "hay", tiene: "tenía", tenía: "tiene", tienen: "tenían", tenían: "tienen", tengo: "tenía",
  va: "iba", iba: "va", van: "iban", iban: "van", voy: "iba", vamos: "íbamos", íbamos: "vamos",
  soy: "era", somos: "éramos", éramos: "somos", estoy: "estaba", estamos: "estábamos", eres: "eras", eras: "eres",
  puede: "podía", podía: "puede", pueden: "podían", quiere: "quería", quería: "quiere", quieren: "querían",
  sabe: "sabía", sabía: "sabe", vive: "vivía", vivía: "vive", trabaja: "trabajaba", trabajaba: "trabaja",
};

// Words that turn the meaning round, both ways, for the one-feature twins.
const ES_PAIRS: [string, string][] = [
  ["siempre", "nunca"], ["antes", "después"], ["más", "menos"], ["mucho", "poco"], ["mucha", "poca"], ["muchos", "pocos"], ["muchas", "pocas"],
  ["bien", "mal"], ["cerca", "lejos"], ["nuevo", "viejo"], ["nueva", "vieja"],
  ["alto", "bajo"], ["alta", "baja"], ["mejor", "peor"], ["alguien", "nadie"], ["también", "tampoco"], ["con", "sin"], ["aquí", "allí"],
  ["este", "ese"], ["esta", "esa"], ["dos", "tres"], ["cuatro", "cinco"], ["seis", "siete"], ["ocho", "nueve"], ["diez", "doce"],
  ["primero", "último"], ["fácil", "difícil"], ["caro", "barato"], ["cara", "barata"], ["rápido", "lento"], ["abierto", "cerrado"],
  ["abierta", "cerrada"], ["comprar", "vender"], ["subir", "bajar"],
];
const EN_PAIRS: [string, string][] = [
  ["always", "never"], ["before", "after"], ["more", "less"], ["a lot", "a little"], ["well", "badly"], ["yesterday", "today"], ["early", "late"],
  ["near", "far from"], ["new", "old"], ["big", "small"], ["tall", "short"], ["better", "worse"], ["with", "without"], ["here", "there"],
  ["this", "that"], ["two", "three"], ["four", "five"], ["six", "seven"], ["eight", "nine"], ["ten", "twelve"], ["first", "last"], ["easy", "hard"],
  ["expensive", "cheap"], ["fast", "slow"], ["open", "closed"], ["start", "finish"], ["buy", "sell"], ["cold", "hot"], ["he", "she"], ["his", "her"],
  ["him", "her"], ["my", "your"],
];
// Set phrases whose words don't turn round on their own (a menos que, sin embargo).
const FIXED = /\b(nunca más|nunca jamás|casi nunca|más que nunca|nada más|una vez más|más allá|es más|mucho gusto|muchas gracias|muchas felicidades|ahora bien|pues bien|o bien|si bien|bien (?:grande|caro|cara|rico|rica|temprano|tarde|lejos|cerca)|con que|con (?:tal|razón|permiso|gusto|frecuencia|cuidado)|(?:cont|cuent|soñ|sueñ|cas|encontr|encuentr|qued|cumpl|bast|acab|termin|trat|compar|coincid|conform|relacion|comunic|enfad|enoj|habl|charl|sal|viv|jueg|jug)\p{L}* con|(?:de |en des|des)?acuerdo con|junto con|no \p{L}+ por qué|a menos que|al menos|por lo menos|lo menos|más o menos|más bien|sin embargo|con tal (de|que)|de nuevo|poco a poco|tarde o temprano|más tarde|un poco|ya no|todavía no|aún no|no más|bien que|mal que|a lot of|after all|as well|well-known|at least|first of all|this is|that is|so far)\b/giu;
function pairSwap(text0: string, pairs: [string, string][], accentWords: boolean): string | null {
  const text = text0.replace(FIXED, (m) => "\u0000".repeat(m.length));
  for (const [a, b] of pairs)
    for (const [x, y] of [[a, b], [b, a]]) {
      const re = new RegExp(`(?<![\\p{L}'])${x}(?![\\p{L}'])`, "iu");
      const m = re.exec(text);
      if (!m) continue;
      if (!accentWords && x === "her") continue; // her: his or him? not safe to turn back
      // In a sentence with no, "No vino nadie" can't become "No vino alguien",
      // nor "No voy nunca" "No voy siempre" in natural Spanish.
      if (accentWords && (x === "nadie" || x === "nunca" || x === "tampoco") && /(?<!\p{L})no(?!\p{L})/iu.test(text0)) continue;
      const to = m[0][0] === m[0][0].toUpperCase() && m[0][0] !== m[0][0].toLowerCase() ? y.charAt(0).toUpperCase() + y.slice(1) : y;
      return text0.slice(0, m.index) + to + text0.slice(m.index + m[0].length);
    }
  return null;
}
const CLITIC = /^(me|te|se|lo|la|le|los|las|les|nos)$/i;
const capFirst = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
/** The sentence said the other way round (no added or taken away), and in the other tense. */
export function spanishTwins(es: string): string[] {
  const out: string[] = [];
  const words = es.split(" ");
  const bare = (w: string) => w.toLowerCase().replace(/^[¿¡«"]+|[.,;:!?»"]+$/g, "");
  const no = words.findIndex((w) => bare(w) === "no");
  const v = words.findIndex((w) => bare(w) in ES_TENSE);
  const negWords = /(?<!\p{L})(nadie|nada|nunca|ningún|ninguna|ninguno|tampoco|jamás|ni)(?!\p{L})/iu;
  const queAfterNo = no >= 0 && /(?<!\p{L})(que|si|por qué)(?!\p{L})/iu.test(words.slice(no).join(" "));
  const fixedNo = no > 0 && /^(todavía|aún|ya|que|si|porque|pero|y|o)$/i.test(bare(words[no - 1]));
  if (no >= 0 && (queAfterNo || fixedNo)) {
    // "No creo que vivan aquí" without no isn't Spanish (creo que viven);
    // "Todavía no", "ya no" and a no inside a later clause stay as they are.
  } else if (no >= 0 && words.length > 3 && !negWords.test(es)) {
    const rest = [...words.slice(0, no), ...words.slice(no + 1)];
    const lead = words[no].match(/^[¿¡«"]+/)?.[0] ?? "";
    if (no === 0 || /[¿¡«".?!]$/.test(words[no - 1] ?? "")) rest[no] = lead + capFirst(rest[no] ?? "");
    out.push(rest.join(" "));
  } else if (no < 0 && v >= 0 && !negWords.test(es) && !/(?<!\p{L})que(?!\p{L})/iu.test(words.slice(v).join(" "))) {
    let at = v;
    while (at > 0 && CLITIC.test(bare(words[at - 1]))) at--;
    const w = words[at];
    const lead = w.match(/^[¿¡«"]+/)?.[0] ?? "";
    const first = at === 0 || /[¿¡«".?!]$/.test(words[at - 1] ?? "") || lead !== "";
    const moved = [...words];
    moved[at] = first ? `${lead}No ${w.slice(lead.length).charAt(0).toLowerCase()}${w.slice(lead.length + 1)}` : `no ${w}`;
    out.push(moved.join(" "));
  }
  else if (no < 0 && !negWords.test(es)) {
    // A sentence that opens with its verb (Llamé, Te llamé, Compraron): no goes first.
    const at = CLITIC.test(bare(words[0] ?? "")) ? 1 : 0;
    const w = bare(words[at] ?? "");
    if (words.length > 2 && w.length > 3 && /(é|ó|aste|iste|amos|emos|imos|aron|ieron|aba|abas|ábamos|ían|ía)$/.test(w) && !/^(después|también|además|según|quizá|así|allí|aquí|día|policía|compañía|alegría|tía|economía|energía|fotografía|mayoría|cafetería|librería|tecnología|biología)$/.test(w)) {
      const first = words[0];
      const lead = first.match(/^[¿¡«"]+/)?.[0] ?? "";
      const moved = [...words];
      moved[0] = `${lead}No ${first.slice(lead.length).charAt(0).toLowerCase()}${first.slice(lead.length + 1)}`;
      out.push(moved.join(" "));
    }
  }
  // The other tense, only in a sentence with one clause (no que, si, cuando...).
  // "Había tocado" can't turn into "hay tocado": haber before a participle stays.
  const beforeParticiple = v >= 0 && /^(hay|había)$/.test(bare(words[v])) && /(ado|ido|to|cho|so)$/.test(bare(words[v + 1] ?? ""));
  if (v >= 0 && !beforeParticiple && !/(?<!\p{L})(que|si|cuando|aunque|mientras|porque)(?!\p{L})/iu.test(es)) {
    const w = words[v];
    const key = bare(w);
    const to = ES_TENSE[key];
    const start = w.toLowerCase().indexOf(key);
    let swapped = to;
    if (w.charAt(start) !== w.charAt(start).toLowerCase()) swapped = capFirst(to);
    const moved = [...words];
    moved[v] = w.slice(0, start) + swapped + w.slice(start + key.length);
    out.push(moved.join(" "));
  }
  const swapped = pairSwap(es, ES_PAIRS, true);
  if (swapped) out.push(swapped);
  return out.filter((t) => norm(t) !== norm(es));
}

const EN_NOT: [RegExp, string][] = [
  [/\b(is|are|was|were) not\b/i, "$1"], [/\b(is|are|was|were|do|does|did|could|should|has|have)n't\b/i, "$1"],
  [/\bcan't\b/i, "can"], [/\bwon't\b/i, "will"], [/\b(I'm|I am) not\b/i, "$1"],
];
const EN_ADD: [RegExp, string][] = [
  [/\b(is|are|was|were)\b/i, "$1n't"], [/\bI'm\b/, "I'm not"], [/\bcan\b/i, "can't"], [/\bwill\b/i, "won't"],
  [/\b(he|she|it)'s\b/i, "$1 isn't"], [/\b(you|we|they)'re\b/i, "$1 aren't"], [/\b([Tt])here's\b/, "$1here isn't"], [/\b(that|this|what)'s\b/i, "$1 isn't"],
];
const EN_TENSE: [RegExp, string][] = [
  [/\bis\b/, "was"], [/\bare\b/, "were"], [/\bwas\b/, "is"], [/\bwere\b/, "are"], [/\bI'm\b/, "I was"],
  [/\b(He|She|It|he|she|it)'s\b/, "$1 was"], [/\b(You|We|They|you|we|they)'re\b/, "$1 were"], [/\b(There|there)'s\b/, "$1 was"], [/\b(That|that)'s\b/, "$1 was"],
];
/** The meaning said the other way round, and in the other tense, when the English allows it. */
export function englishTwins(en: string): string[] {
  const out: string[] = [];
  // Questions only change in their numbers and little words: "Who aren't...?" isn't English.
  const question = /^\s*(who|what|where|when|why|how|which|whose)\b/i.test(en) || /\?/.test(en.split(/[.!]/)[0] ?? "");
  const not = question ? undefined : EN_NOT.find(([re]) => re.test(en));
  if (not) out.push(en.replace(not[0], not[1]));
  else if (!question) {
    const add = EN_ADD.find(([re]) => re.test(en));
    if (add) out.push(en.replace(add[0], add[1]));
  }
  if (!question && !/\b(not|n't)\b|n't\b/.test(en)) {
    const t = EN_TENSE.find(([re]) => re.test(en));
    if (t) out.push(en.replace(t[0], t[1]));
  }
  const swapped = pairSwap(en, EN_PAIRS, false);
  if (swapped) out.push(swapped);
  return out.filter((t) => norm(t) !== norm(en));
}

/** Shared words between two texts, over all their words. */
function overlapOf(a: string, b: string): number {
  const x = wordsOf(a), y = wordsOf(b);
  let n = 0;
  for (const w of x) if (y.has(w)) n++;
  return n / Math.max(1, new Set([...x, ...y]).size);
}

/** A small, stable hash: the same lesson always gets the same items. */
function hash(t: string): number {
  let h = 2166136261;
  for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** The correct option placed among the others at a stable position. */
function place(right: string, others: string[]): { options: string[]; correctIndex: number } {
  const at = hash(right) % (others.length + 1);
  const options = [...others];
  options.splice(at, 0, right);
  return { options, correctIndex: at };
}

type Tier = "en" | "es-help" | "es";
/** A course in another language (Italian): what its heard questions avoid,
 * and its one-feature twins for "Which sentence did you hear?". */
export type OtherLanguage = { avoid: RegExp; twins: (text: string) => string[] };
/** Beginner and Elementary in English; Intermediate in Spanish with English
 * meanings; Upper Intermediate and up all in Spanish (spanish-only.ts). */
function tierOf(level: string): Tier {
  const lv = level.toLowerCase();
  if (lv === "a1" || lv === "a2") return "en";
  if (lv === "b1") return "es-help";
  return "es";
}

function dictation(s: Source, tier: Tier): DictationExercise {
  const en = s.en ? ` (${s.en.replace(/[.]$/, "")})` : "";
  return {
    type: "dictation",
    audio: s.es,
    ...(s.alts.length ? { altAnswers: s.alts } : {}),
    explanation: tier === "en" ? `You heard: "${s.es}"${en}` : tier === "es-help" ? `Oíste: «${s.es}»${en}` : `Oíste: «${s.es}»`,
  };
}

const GENDER_WORD = /\b(he|she|him|her|his|hers|himself|herself)\b/gi;
/** Two English sentences that differ only in he/she, him/her, his/her. */
const sameButGender = (a: string, b: string) => a !== b && a.replace(GENDER_WORD, "·").toLowerCase() === b.replace(GENDER_WORD, "·").toLowerCase();

function meaning(s: Source, pool: Source[], tier: Tier): ListenChooseExercise | null {
  if (!s.en) return null;
  const mine = norm(s.en);
  const seen = new Set([mine]);
  const others: string[] = [];
  // First the same sentence with one thing changed (yes or no, now or
  // then), then the lesson's meanings that share the most words with it:
  // the learner has to catch the whole sentence.
  for (const t of englishTwins(s.en)) {
    if (seen.has(norm(t))) continue;
    // At every level (Ricardo's Intermediate audit, 8.01/8.02; Beginner and
    // Elementary since the 2026-12-08 site audit): he or she, his or her,
    // him or her is a wrong option only when the Spanish says who (él,
    // ella). "Habla francés", "Le doy un libro" fit both.
    if (sameButGender(t, s.en) && !/(?<!\p{L})(él|ella|ellos|ellas)(?!\p{L})/iu.test(s.es)) continue;
    seen.add(norm(t));
    others.push(t);
  }
  // No twin to set against it: one caught word would give the answer away,
  // so the sentence is dictated instead.
  if (!others.length) return null;
  const ranked = pool
    .filter((p) => p.en && p.key !== s.key)
    .sort((a, b) => overlapOf(b.en!, s.en!) - overlapOf(a.en!, s.en!) || Math.abs(a.en!.length - s.en!.length) - Math.abs(b.en!.length - s.en!.length) || hash(a.key) - hash(b.key));
  for (const p of ranked) {
    if (others.length === 3) break;
    const k = norm(p.en!);
    if (seen.has(k)) continue;
    seen.add(k);
    others.push(p.en!);
  }
  if (others.length < 3) return null;
  return {
    type: "listen-choose",
    audio: s.es,
    question: tier === "en" ? "Listen. What does it mean?" : "Escucha. ¿Qué significa?",
    ...place(s.en, others),
    explanation: tier === "en" ? `You heard: "${s.es}" (${s.en.replace(/[.]$/, "")})` : `Oíste: «${s.es}» (${s.en.replace(/[.]$/, "")})`,
  };
}

function heard(s: Source, pool: Source[], other?: OtherLanguage): ListenChooseExercise | null {
  const mine = wordsOf(s.es);
  const overlap = (t: string) => {
    const w = wordsOf(t);
    let n = 0;
    for (const x of w) if (mine.has(x)) n++;
    return n / Math.max(1, new Set([...w, ...mine]).size);
  };
  const seen = new Set([norm(s.es)]);
  const others: string[] = [];
  // The same sentence with one thing changed first (see spanishTwins).
  for (const t of (other ? other.twins : spanishTwins)(s.es)) {
    if (seen.has(norm(t))) continue;
    seen.add(norm(t));
    others.push(t);
  }
  if (!others.length) return null;
  const ranked = pool
    .filter((p) => p.key !== s.key)
    .map((p) => ({ p, o: overlap(p.es) }))
    .sort((a, b) => b.o - a.o || hash(a.p.key) - hash(b.p.key));
  for (const { p } of ranked) {
    if (others.length === 3) break;
    const k = norm(p.es);
    if (seen.has(k)) continue;
    seen.add(k);
    others.push(p.es);
  }
  if (others.length < 3) return null;
  return {
    type: "listen-choose",
    audio: s.es,
    question: other ? "Listen. Which sentence did you hear?" : "Escucha. ¿Qué frase oíste?",
    ...place(s.es, others),
    explanation: other ? `You heard: "${s.es}"` : `Oíste: «${s.es}»`,
  };
}

/** The lesson's Spanish sentences with their English, teaching examples
 * first (one per section in turn), then the practice left out of the 20,
 * then the rest. */
function sources(l: Lesson, core: Set<Exercise>, avoid: RegExp = AVOID): Source[] {
  const examples = roundRobin(
    l.sections.map((s) => (s.examples ?? []).flatMap((ex) => {
      const src = fromEnglish(ex.es, ex.en, []);
      return src ? [src] : [];
    })),
  );
  const all = [...l.sections.flatMap((s) => s.checkpoint ?? []), ...l.exercises];
  const left: Source[] = [];
  const shown: Source[] = [];
  for (const e of all) {
    const s = englishSource(e);
    if (s) (core.has(e) ? shown : left).push(s);
  }
  // Read-aloud examples with no English still work for "which did you hear"
  // and dictation.
  const bare = roundRobin(l.sections.map((s) => (s.examples ?? []).filter((ex) => !ex.en).map((ex) => stripNote(ex.es))))
    .filter((t) => t.length >= 8 && t.length <= 110 && t.split(/\s+/).length >= 3)
    .map((t) => ({ es: t, alts: [], key: norm(t) }) as Source);
  const out: Source[] = [];
  const keys = new Set<string>();
  for (const s of [...examples, ...left, ...shown, ...bare]) {
    if (keys.has(s.key) || avoid.test(s.es) || s.es.length > 110) continue;
    keys.add(s.key);
    out.push({ ...s, es: s.es.trim() });
  }
  return out;
}

/** The lesson with its heard questions added (see the rule above), for
 * the new Spanish course. `level` is its new-course level (a1 ... c2). */
export function withListeningPractice(l: Lesson, level: string, pickCore: (l: Lesson) => Set<Exercise>, other?: OtherLanguage): Lesson {
  if (other ? keepsAuthoredOrder(l) || l.unitReview : !speaksSpanish(l)) return l;
  const all = [...l.sections.flatMap((s) => s.checkpoint ?? []), ...l.exercises];
  const marked: Lesson = { ...l, heard: true };
  let need = listenTarget(Math.min(20, all.length)) - all.filter(isListening).length;
  if (need <= 0) return marked;

  // A lesson keeps at least one question in four where the learner
  // produces Spanish (say, write, translate into it, rewrite): heard items
  // never push it under that, so a lesson that is mostly choosing gets fewer.
  const produce = all.filter((e) => stageOf(e) === "run" || (e.type === "translate" && ["transform", "spot-error"].includes(familyOf(e)))).length;
  if (produce * 4 >= all.length) need = Math.min(need, produce * 4 - all.length);
  if (need <= 0) return marked;
  // Another course keeps its instructions in English at every level: the
  // meaning to pick up to Intermediate, the sentence heard from Upper Intermediate.
  const tier: Tier = other ? (["a1", "a2", "b1"].includes(level.toLowerCase()) ? "en" : "es") : tierOf(level);
  const core = pickCore(l);
  const said = new Set(all.flatMap((e) => (e.type === "speak" ? [norm(e.text)] : [])));
  const already = new Set(all.flatMap((e) => (isListening(e) ? [norm((e as DictationExercise | ListenChooseExercise).audio)] : [])));
  const pool = sources(l, core, other?.avoid);
  const fresh = pool.filter((s) => !said.has(s.key) && !already.has(s.key));

  const added: Exercise[] = [];
  let turn = hash(l.slug) % 2;
  for (const s of fresh) {
    if (need <= 0) break;
    const choose = tier === "es" ? heard(s, pool, other) : meaning(s, pool, tier);
    const item = turn % 2 === 0 ? (choose ?? dictation(s, other ? "en" : tier)) : dictation(s, other ? "en" : tier);
    added.push(item);
    turn++;
    need--;
  }
  if (!added.length) return marked;
  let exercises = [...l.exercises, ...added];
  // Still within the 30 a lesson part may hold (questionCap.ts): left-out
  // recognition questions make room, latest first.
  let over = all.length - l.exercises.length + exercises.length - MAX_LESSON_QUESTIONS;
  if (over > 0) {
    const rank = { crawl: 0, walk: 1, run: 2 } as const;
    const spare = l.exercises
      .map((e, i) => ({ e, i }))
      .filter(({ e }) => !core.has(e) && e.type !== "speak" && e.type !== "write" && !isListening(e))
      .sort((a, b) => rank[stageOf(a.e)] - rank[stageOf(b.e)] || b.i - a.i);
    const drop = new Set<Exercise>();
    for (const { e } of spare) {
      if (over <= 0) break;
      drop.add(e);
      over--;
    }
    exercises = exercises.filter((e) => !drop.has(e));
  }
  return { ...marked, exercises };
}
