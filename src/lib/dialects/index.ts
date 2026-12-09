// Phrase of the day: the learner picks a dialect of the language they're
// learning (Mexico, Rioplatense, Spain, Québec, Kansai ...) and gets one
// phrase from it each day, with its meaning and audio. They can add it to
// flashcards, which puts it in daily review.
//
// Everyone on the same dialect sees the same phrase on the same day (by
// their own calendar date), on the website and the app alike. Phrases go
// round in order; a dialect with 30 phrases comes back to its first one
// after 30 days. To add phrases, append to the end of a list so today's
// phrase doesn't jump for anyone.
//
// Shared code: the whole src/lib/dialects folder is copied byte-identical
// into the website (lengo) and the app (lengo-mobile). No storage calls here.
import type { Dialect, DialectPhrase } from "./types";
import { SPANISH_DIALECTS } from "./es";
import { CHINESE_DIALECTS, ENGLISH_DIALECTS, FRENCH_DIALECTS, GERMAN_DIALECTS, JAPANESE_DIALECTS, KOREAN_DIALECTS, PORTUGUESE_DIALECTS } from "./others";

export type { Dialect, DialectPhrase } from "./types";

/** Courses that have dialects to choose from (by course id: es, fr ...). */
export const DIALECTS_BY_COURSE: Record<string, Dialect[]> = {
  es: SPANISH_DIALECTS,
  fr: FRENCH_DIALECTS,
  pt: PORTUGUESE_DIALECTS,
  de: GERMAN_DIALECTS,
  ja: JAPANESE_DIALECTS,
  ko: KOREAN_DIALECTS,
  zh: CHINESE_DIALECTS,
  en: ENGLISH_DIALECTS,
};

export function dialectsFor(course: string): Dialect[] {
  return DIALECTS_BY_COURSE[course] ?? [];
}

export function hasDialects(course: string): boolean {
  return dialectsFor(course).length > 0;
}

export function findDialect(course: string, id: string | null | undefined): Dialect | null {
  if (!id) return null;
  return dialectsFor(course).find((d) => d.id === id) ?? null;
}

/** The learner's chosen dialect per course: { es: "mexico", fr: "quebec" }. */
export type DialectChoices = Record<string, string>;

/** Stored in the account's auth user_metadata under this key, so the
 * website and the app share the choice without a schema change. */
export const DIALECTS_METADATA_KEY = "deepend_dialects";
export const DIALECTS_STORAGE_KEY = "deepend-dialects";

/** Keeps only known course -> dialect pairs. */
export function normalizeChoices(raw: unknown): DialectChoices {
  const out: DialectChoices = {};
  if (!raw || typeof raw !== "object") return out;
  for (const [course, id] of Object.entries(raw as Record<string, unknown>)) {
    if (typeof id === "string" && findDialect(course, id)) out[course] = id;
  }
  return out;
}

/** Days since 1970-01-01 for the learner's own calendar date. */
export function localDayNumber(date: Date = new Date()): number {
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000);
}

/** The phrase for a given day (0 = today, 1 = yesterday ...). */
export function phraseForDay(dialect: Dialect, daysAgo = 0, date: Date = new Date()): DialectPhrase {
  const n = dialect.phrases.length;
  const day = localDayNumber(date) - daysAgo;
  return dialect.phrases[((day % n) + n) % n];
}

/** Today's phrase first, then the days before it (no repeats). */
export function recentPhrases(dialect: Dialect, days: number, date: Date = new Date()): { daysAgo: number; phrase: DialectPhrase }[] {
  const count = Math.min(days, dialect.phrases.length);
  return Array.from({ length: count }, (_, daysAgo) => ({ daysAgo, phrase: phraseForDay(dialect, daysAgo, date) }));
}

/** The flashcard "lesson" a phrase card is filed under, so the same phrase
 * from the same dialect is never added twice. */
export function phraseCardSource(course: string, dialect: Dialect): string {
  return `phrase-of-the-day-${course}-${dialect.id}`;
}

/** Card title, e.g. "Phrase of the day · Mexico". */
export function phraseCardTitle(dialect: Dialect): string {
  return `Phrase of the day · ${dialect.name}`;
}

/** The text a flashcard shows on its back: the meaning, plus the reading
 * for Chinese and Japanese. */
export function phraseCardBack(phrase: DialectPhrase): string {
  return phrase.reading ? `${phrase.meaning} (${phrase.reading})` : phrase.meaning;
}
