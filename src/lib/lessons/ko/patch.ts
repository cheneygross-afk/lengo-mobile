// Synced from cheneygross-afk/lengo:src/lib/lessons/ko/patch.ts by scripts/sync-content.mjs -- edit it there, not here.
// The unit-audit fix helpers (shared with the Chinese course, zh/patch.ts),
// with Korean prompts for the typed item builders.
import type { FillBlankExercise, TranslateExercise } from "../types";
export * from "../zh/patch";
export const tr = (source: string, answer: string, alts: string[], explanation: string, prompt = "Write it in Korean."): TranslateExercise => ({ type: "translate", direction: "en-es", prompt, source, answer, altAnswers: alts, explanation });
export const fb = (sentence: string, answer: string, alts: string[], explanation: string, prompt = "Complete the sentence."): FillBlankExercise => ({ type: "fill-blank", prompt, sentence, answer, altAnswers: alts, explanation });

import type { Exercise, LessonTable, SpeakExercise } from "../types";
import { unitCheck, say, type Op } from "../zh/patch";
/** A speaking item with its English cue. */
export const Say = (ko: string, en: string, why: string): SpeakExercise => say(ko, why, `Say it in Korean: "${en}"`);
/** The hand-written unit check: 18 new questions, an at-a-glance table, then the unit's writing task. */
export const koCheck = (items: Exercise[], glance: LessonTable): Op => (l) => {
  const out = unitCheck(["Eighteen new questions on the whole unit, none copied from the lessons. Four are heard and three are spoken. The unit's writing task comes last."], items, [glance])(l);
  return { ...out, sections: [{ ...out.sections[0], heading: "The unit in one page" }] };
};
