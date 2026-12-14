// Synced from cheneygross-afk/lengo:src/lib/lessons/ja/patch.ts by scripts/sync-content.mjs -- edit it there, not here.
// The unit-audit fix helpers (shared with the Chinese course, zh/patch.ts),
// with Japanese prompts for the typed item builders.
import type { FillBlankExercise, TranslateExercise } from "../types";
export * from "../zh/patch";
export const tr = (source: string, answer: string, alts: string[], explanation: string, prompt = "Say it in Japanese (kanji or kana)."): TranslateExercise => ({ type: "translate", direction: "en-es", prompt, source, answer, altAnswers: alts, explanation });
export const fb = (sentence: string, answer: string, alts: string[], explanation: string, prompt = "Complete (kanji or kana)."): FillBlankExercise => ({ type: "fill-blank", prompt, sentence, answer, altAnswers: alts, explanation });
