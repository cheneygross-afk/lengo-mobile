// Shared code: the whole src/lib/dialects folder is copied byte-identical
// into the website (lengo) and the app (lengo-mobile). No storage calls here.

export type DialectPhrase = {
  /** The phrase as people in that region say it. */
  text: string;
  /** Pinyin or kana reading, for Chinese and Japanese phrases with characters. */
  reading?: string;
  /** What it means, in the learner's own language (English; Spanish for the English course). */
  meaning: string;
  /** One short line on when or how it's used. */
  note: string;
};

export type Dialect = {
  /** Stable id, stored in the learner's account: never rename one. */
  id: string;
  /** Short name on tiles and the card ("Mexico", "Rioplatense"). */
  name: string;
  /** Where it's spoken, one line. */
  where: string;
  /** Voice for the audio (a tag /api/pronounce accepts). */
  speech: string;
  phrases: DialectPhrase[];
};
