// Synced from cheneygross-afk/lengo:src/lib/grammar/search.ts by scripts/sync-content.mjs -- edit it there, not here.
// Search for the Spanish grammar guides list (/grammar). The page builds a
// small index on the server (buildGuideIndex) and the browser filters it as
// the learner types (searchGuides), so nothing is fetched while searching.
//
// Each guide carries its title and description as written, plus one string
// of the distinct words from its headings, tables, Spanish examples, common
// mistakes and FAQ questions, folded to lowercase without accents. The
// explanations themselves are left out: they mention most topics in
// passing, which would put half the list in every result, and keeping only
// distinct words keeps the index small.
import type { GrammarGuide } from "./types";

export type GuideSearchEntry = {
  slug: string;
  title: string;
  description: string;
  level: GrammarGuide["level"];
  /** The level's display name ("Beginner"), searchable too. */
  levelName: string;
  /** Distinct folded words from the rest of the guide, space-separated. */
  words: string;
};

/** Lowercase, accents dropped and punctuation turned to spaces, so "Ser vs. Estar" reads "ser vs estar" and "cual" finds "cuál". */
export function fold(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

// English filler words people type into a search box ("how to use the
// subjunctive"). They are dropped from a query unless they are all it has,
// so the topic words decide the match. Spanish words such as "a", "de" or
// "que" are kept: they are grammar topics here.
const FILLER = new Set([
  "the", "an", "to", "of", "in", "on", "how", "do", "does", "i", "you", "use", "using", "used", "when", "what", "which",
  "is", "are", "and", "or", "for", "with", "vs", "versus", "spanish", "grammar", "guide", "guides", "difference",
  "between", "rules", "rule",
]);

export function buildGuideIndex(guides: GrammarGuide[], levelName: (level: string) => string): GuideSearchEntry[] {
  return guides.map((g) => {
    const text = [
      g.metaTitle,
      ...g.sections.flatMap((s) => [
        s.heading,
        ...(s.table ? [...s.table.headers, ...s.table.rows.flat()] : []),
        ...(s.examples ?? []).map((e) => e.es),
      ]),
      ...g.mistakes.flatMap((m) => [m.wrong, m.right]),
      ...g.faqs.map((f) => f.q),
    ].join(" ");
    const shown = new Set(fold(`${g.title} ${g.description}`).split(" "));
    const words = [...new Set(fold(text).split(" "))].filter((w) => w.length > 1 && !FILLER.has(w) && !shown.has(w)).join(" ");
    return { slug: g.slug, title: g.title, description: g.description, level: g.level, levelName: levelName(g.level), words };
  });
}

// Other names a learner may type for a topic, mostly the Spanish names of
// grammar terms ("subjuntivo"), mapped to the words the guides use. Keys
// and values are folded.
const ALIASES: Record<string, string[]> = {
  subjuntivo: ["subjunctive"],
  indicativo: ["indicative"],
  preterito: ["preterite", "past"],
  preterite: ["preterito"],
  indefinido: ["preterite"],
  imperfecto: ["imperfect"],
  pasado: ["past"],
  presente: ["present"],
  futuro: ["future"],
  condicional: ["conditional"],
  perfecto: ["perfect"],
  pluscuamperfecto: ["pluperfect"],
  imperativo: ["imperative", "commands"],
  mandatos: ["commands"],
  mandato: ["commands"],
  command: ["commands"],
  imperative: ["commands"],
  pronombres: ["pronouns"],
  pronombre: ["pronouns"],
  reflexivos: ["reflexive"],
  reflexivo: ["reflexive"],
  articulos: ["articles"],
  articulo: ["articles"],
  genero: ["gender"],
  adjetivos: ["adjective"],
  adjetivo: ["adjective"],
  adverbios: ["adverbs"],
  preposiciones: ["prepositions"],
  preposicion: ["prepositions"],
  tildes: ["accent"],
  tilde: ["accent"],
  acentos: ["accent"],
  acento: ["accent"],
  gerundio: ["gerund"],
  infinitivo: ["infinitive"],
  comparativos: ["comparisons"],
  comparativo: ["comparisons"],
  superlativos: ["superlatives"],
  negacion: ["negative"],
  negativos: ["negative"],
  posesivos: ["possessives"],
  demostrativos: ["demonstratives"],
  preguntas: ["question"],
  interrogativos: ["question"],
  relativos: ["relative"],
  pasiva: ["passive"],
  diminutivos: ["diminutives"],
  aumentativos: ["augmentatives"],
  puntuacion: ["punctuation"],
  conectores: ["connectors"],
  estilo: ["style", "speech"],
  verbos: ["verbs"],
  verbo: ["verbs"],
  tiempos: ["tenses"],
  tiempo: ["tense"],
  irregulares: ["irregular"],
  regulares: ["regular"],
  vos: ["voseo"],
};

/** The words of a query that decide a match, folded. */
export function queryTerms(query: string): string[] {
  const all = fold(query).split(" ").filter(Boolean);
  const topic = all.filter((w) => !FILLER.has(w));
  return topic.length > 0 ? topic : all;
}

function withoutFiller(folded: string): string {
  return folded
    .split(" ")
    .filter((w) => !FILLER.has(w))
    .join(" ");
}

/** True when `word` starts a word in `text` (both folded). */
function startsWord(text: string, word: string): boolean {
  return ` ${text}`.includes(` ${word}`);
}

/** True when `word` is a whole word of `text` (both folded). */
function hasWord(text: string, word: string): boolean {
  return ` ${text} `.includes(` ${word} `);
}

/** The forms of a term to look for: the term, a plural without its "s" ("tenses" finds "tense") and its aliases. */
function formsOf(term: string): string[] {
  const forms = [term];
  if (term.length > 4 && term.endsWith("s")) forms.push(term.slice(0, -1));
  forms.push(...(ALIASES[term] ?? []));
  return forms;
}

/**
 * How well one form matches a guide, 0 for no match. Words of one or two
 * letters ("a", "se", "ir") must match a whole word, or they would match
 * nearly everything.
 */
function formScore(form: string, title: string, desc: string, words: string): number {
  if (form.length <= 2) {
    if (hasWord(title, form)) return 6;
    if (hasWord(desc, form)) return 3;
    if (hasWord(words, form)) return 1;
    return 0;
  }
  if (startsWord(title, form)) return 6;
  if (title.includes(form)) return 4;
  if (startsWord(desc, form)) return 3;
  if (desc.includes(form)) return 2;
  if (startsWord(words, form)) return 1;
  if (form.length >= 4 && words.includes(form)) return 0.5;
  return 0;
}

/** The score at or above which a guide counts as being about the query, not only touching on it. */
export const STRONG_MATCH = 2;

/**
 * Guides that match every term of the query, best first: a term in the
 * title counts most, then the description and level, then the rest of the
 * guide. Ties keep the list's own order (by level). Each result says
 * whether it is about the query (strong) or only covers it in passing, so
 * the page can show those second. An empty query matches nothing; the page
 * shows the full list instead.
 */
export type GuideSearchResult = GuideSearchEntry & {
  /** Every term is in the title, description or level name. Otherwise the guide only covers the topic along the way. */
  strong: boolean;
};

export function searchGuides(entries: GuideSearchEntry[], query: string): GuideSearchResult[] {
  const terms = queryTerms(query);
  if (terms.length === 0) return [];
  const scored: { entry: GuideSearchEntry; score: number; weakest: number; i: number }[] = [];
  entries.forEach((entry, i) => {
    const title = fold(entry.title);
    const desc = `${fold(entry.description)} ${fold(entry.levelName)}`;
    let score = 0;
    let weakest = Infinity;
    for (const t of terms) {
      const best = Math.max(...formsOf(t).map((f) => formScore(f, title, desc, entry.words)));
      if (best === 0) return;
      score += best;
      weakest = Math.min(weakest, best);
    }
    // A query typed as one phrase that appears whole in the title ("ser vs
    // estar", "por para") ranks that guide first.
    if (terms.length > 1 && withoutFiller(title).includes(terms.join(" "))) score += 10;
    scored.push({ entry, score, weakest, i });
  });
  return scored
    .sort((a, b) => b.score - a.score || a.i - b.i)
    .map(({ entry, weakest }) => ({ ...entry, strong: weakest >= STRONG_MATCH }));
}
