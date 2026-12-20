// Synced from cheneygross-afk/lengo:src/lib/conjugation/lookup.ts by scripts/sync-content.mjs -- edit it there, not here.
// Finding verbs: by infinitive (accent-insensitive, "levantarse" too), by
// any conjugated form ("tuvimos" -> tener, "me levanté" -> levantarse),
// or by English meaning ("to choose" -> elegir, escoger).

import { conjugate, simpleFormsOf, specFor } from "./conjugate";
import { foldForSearch } from "./spelling";
import { TENSES, type Person, type TenseId } from "./types";
import { VERB_SPECS } from "./verbs";

export type VerbListItem = {
  infinitive: string;
  en: string;
  rank: number;
  irregular: boolean;
  prn?: "also" | "only";
};

let list: VerbListItem[] | null = null;

/** Every verb in the verb list, most frequent first. */
export function verbList(): VerbListItem[] {
  if (!list) {
    list = VERB_SPECS.map((s) => ({
      infinitive: s.prn === "only" ? `${s.inf}se` : s.inf,
      en: s.prn === "only" ? s.enSe ?? s.en : s.en,
      rank: s.rank,
      irregular: conjugate(s.inf)!.irregular,
      prn: s.prn,
    }));
  }
  return list;
}

export type FormHit = {
  /** "tener", or "levantarse" when the form was typed with a reflexive pronoun. */
  infinitive: string;
  tense: TenseId | "gerund" | "participle" | "infinitive";
  person?: Person;
  /** The form as written in the table, with accents. */
  form: string;
};

let index: Map<string, FormHit[]> | null = null;

function add(key: string, hit: FormHit) {
  const k = foldForSearch(key);
  const arr = index!.get(k);
  if (!arr) index!.set(k, [hit]);
  else if (!arr.some((h) => h.infinitive === hit.infinitive && h.tense === hit.tense && h.person === hit.person)) arr.push(hit);
}

function buildIndex() {
  index = new Map();
  for (const s of VERB_SPECS) {
    const c = simpleFormsOf(s.inf)!;
    add(s.inf, { infinitive: s.inf, tense: "infinitive", form: s.inf });
    add(c.gerund, { infinitive: s.inf, tense: "gerund", form: c.gerund });
    for (const p of c.participle.split(" / ")) add(p, { infinitive: s.inf, tense: "participle", form: p });
    if (s.inf === "haber") add("hay", { infinitive: "haber", tense: "pres", person: "el", form: "hay" });
    for (const [t, table] of Object.entries(c.tenses) as [TenseId, Partial<Record<Person, string | null>>][]) {
      for (const [person, f] of Object.entries(table) as [Person, string | null][]) {
        if (!f) continue;
        for (const alt of f.split(" / ")) add(alt, { infinitive: s.inf, tense: t, person, form: alt });
      }
    }
    if (c.seGerund && c.seImpAff) {
      // Commands and gerunds with the pronoun attached: levántate, sentándose.
      const inf = `${s.inf}se`;
      add(inf, { infinitive: inf, tense: "infinitive", form: inf });
      add(c.seGerund, { infinitive: inf, tense: "gerund", form: c.seGerund });
      for (const [person, f] of Object.entries(c.seImpAff) as [Person, string | null][]) {
        if (f) for (const alt of f.split(" / ")) add(alt, { infinitive: inf, tense: "impAff", person, form: alt });
      }
    }
  }
}

/** Builds the form index ahead of the first search (it takes a moment on a phone). */
export function warmUpLookup(): void {
  if (!index) buildIndex();
}

const REFLEXIVES = new Set(["me", "te", "se", "nos", "os"]);
const SUBJECTS = new Set(["yo", "tu", "vos", "el", "ella", "usted", "ud", "nosotros", "nosotras", "vosotros", "vosotras", "ellos", "ellas", "ustedes", "uds"]);
const HABER = new Set(["he", "has", "ha", "hemos", "habeis", "han", "habia", "habias", "habiamos", "habiais", "habian", "hube", "hubiste", "hubo", "hubimos", "hubisteis", "hubieron", "habre", "habras", "habra", "habremos", "habreis", "habran", "habria", "habrias", "habriamos", "habriais", "habrian", "haya", "hayas", "hayamos", "hayais", "hayan", "hubiera", "hubieras", "hubieramos", "hubierais", "hubieran", "hubiese", "hubieses", "hubiesemos", "hubieseis", "hubiesen", "hubiere", "hubieres", "hubieremos", "hubiereis", "hubieren"]);

/** Every verb form that matches what was typed, ignoring accents, a subject pronoun, "no", a reflexive pronoun and a form of haber. */
export function findByForm(query: string): FormHit[] {
  if (!index) buildIndex();
  let words = foldForSearch(query).replace(/[¿?¡!.,;:"]/g, " ").split(/\s+/).filter(Boolean);
  if (words[0] === "no") words = words.slice(1);
  if (words.length > 1 && SUBJECTS.has(words[0])) words = words.slice(1);
  if (words[0] === "no") words = words.slice(1);
  let reflexive = false;
  if (words.length > 1 && REFLEXIVES.has(words[0])) {
    reflexive = true;
    words = words.slice(1);
  }
  let compound = false;
  if (words.length === 2 && HABER.has(words[0])) {
    compound = true;
    words = words.slice(1);
  }
  if (words.length !== 1) return [];
  let hits = index!.get(words[0]) ?? [];
  // Typed with an accent ("habló"): drop the forms that only match without it ("hablo").
  const typed = query.normalize("NFC").toLowerCase().split(/\s+/).pop()!.replace(/[¿?¡!.,;:"]/g, "");
  if (/[áéíóúü]/.test(typed) && hits.some((h) => h.form === typed)) hits = hits.filter((h) => h.form === typed);
  return hits
    .filter((h) => !compound || h.tense === "participle")
    .map((h) => (reflexive && !h.infinitive.endsWith("se") ? { ...h, infinitive: `${h.infinitive}se` } : h));
}

/**
 * A verb not in the list, as typed. Without its accent, an -eír/-oír
 * compound (entreoir) is read as one (entreoír).
 */
function unlistedVerb(query: string) {
  const typed = query.trim().toLowerCase().replace(/\s+/g, "");
  const accented = typed.replace(/([eo])ir(se)?$/, "$1ír$2");
  if (accented !== typed) {
    const a = conjugate(accented);
    if (a?.known) return null;
    if (a?.like) return a;
  }
  const c = conjugate(typed);
  return c && !c.known ? c : null;
}

export type VerbSearchResult = {
  infinitive: string;
  en: string;
  known: boolean;
  /** For a verb not in the list that is a compound of one (entretraer), that verb (traer). */
  like?: string;
  /** How it matched. */
  via: "infinitive" | "form" | "english";
  hits?: FormHit[];
};

/** Verbs for a search box: exact infinitive first, then verbs the typed word is a form of, then infinitives starting with it, then English meanings. */
export function searchVerbs(query: string, limit = 12): VerbSearchResult[] {
  const q = foldForSearch(query).replace(/^to\s+/, "to ");
  if (!q) return [];
  const out: VerbSearchResult[] = [];
  const seen = new Set<string>();
  const push = (r: VerbSearchResult) => {
    if (seen.has(r.infinitive) || out.length >= limit) return;
    seen.add(r.infinitive);
    out.push(r);
  };
  const verbs = verbList();
  const compact = q.replace(/\s+/g, "");
  for (const spec of VERB_SPECS) {
    const f = foldForSearch(spec.inf);
    let inf: string | null = null;
    if (compact === f) inf = spec.prn === "only" ? `${spec.inf}se` : spec.inf;
    else if (compact === `${f}se`) inf = `${spec.inf}se`;
    if (inf) push({ infinitive: inf, en: conjugate(inf)!.en, known: true, via: "infinitive" });
  }
  // Any other infinitive (a compound like entretraer, or a regular verb
  // not in the list), unless the letters typed so far start a listed verb.
  if (!q.startsWith("to ")) {
    const c = unlistedVerb(query);
    if (c && !verbs.some((v) => foldForSearch(v.infinitive).startsWith(compact))) {
      push({ infinitive: c.infinitive, en: "", known: false, like: c.like, via: "infinitive" });
    }
  }
  const byForm = new Map<string, FormHit[]>();
  for (const h of findByForm(query)) {
    if (h.tense === "infinitive") continue;
    const arr = byForm.get(h.infinitive) ?? [];
    arr.push(h);
    byForm.set(h.infinitive, arr);
  }
  const rankOf = (inf: string) => specFor(inf.replace(/se$/, ""))?.rank ?? specFor(inf)?.rank ?? 9999;
  for (const [inf, hits] of [...byForm].sort((a, b) => rankOf(a[0]) - rankOf(b[0]))) {
    push({ infinitive: inf, en: conjugate(inf)?.en ?? "", known: true, via: "form", hits });
  }
  if (q.length >= 2 && !q.includes(" ")) {
    for (const v of verbs) if (foldForSearch(v.infinitive).startsWith(q)) push({ infinitive: v.infinitive, en: v.en, known: true, via: "infinitive" });
  }
  if (q.length >= 3) {
    const needle = q.startsWith("to ") ? q : `to ${q}`;
    const wordRe = new RegExp(`(^|[^a-z])${needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}($|[^a-z])`);
    for (const v of verbs) if (wordRe.test(foldForSearch(v.en))) push({ infinitive: v.infinitive, en: v.en, known: true, via: "english" });
  }
  // A verb not in the list whose letters also start a listed verb.
  if (out.length === 0) {
    const c = unlistedVerb(query);
    if (c) push({ infinitive: c.infinitive, en: "", known: false, like: c.like, via: "infinitive" });
  }
  return out;
}

/** "Preterite, yo" -- for describing a form hit. */
export function describeHit(h: FormHit): string {
  if (h.tense === "gerund") return "gerund";
  if (h.tense === "participle") return "participle";
  if (h.tense === "infinitive") return "infinitive";
  const t = TENSES.find((x) => x.id === h.tense)!;
  const who = h.person === "tu" ? "tú" : h.person === "el" ? (h.tense === "impAff" ? "usted" : "él/ella/usted") : h.person === "ellos" ? (h.tense === "impAff" ? "ustedes" : "ellos/ellas/ustedes") : h.person === "nos" ? "nosotros" : h.person;
  return `${t.en}, ${who}`;
}
