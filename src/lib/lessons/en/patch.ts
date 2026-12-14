// Synced from cheneygross-afk/lengo:src/lib/lessons/en/patch.ts by scripts/sync-content.mjs -- edit it there, not here.
// The unit-audit fix helpers (shared with the Chinese course, zh/patch.ts),
// with the English course's prompts: Spanish at the first two levels,
// English from Intermediate.
import type { Exercise, FillBlankExercise, LessonTable, SpeakExercise, TranslateExercise, WordOrderExercise } from "../types";
import { unitCheck, say, type Op } from "../zh/patch";
export * from "../zh/patch";

/** Spanish to English, typed. `es` picks the Spanish prompt (first two levels). */
export const tr = (source: string, answer: string, alts: string[], explanation: string, prompt = "Translate into English."): TranslateExercise => ({ type: "translate", direction: "es-en", prompt, source, answer, altAnswers: alts, explanation });
export const trEs = (source: string, answer: string, alts: string[], explanation: string): TranslateExercise => tr(source, answer, alts, explanation, "Traduce al inglés.");
/** A gap in an English sentence; `en` is the Spanish meaning with the gap's words in [brackets]. */
export const fb = (sentence: string, answer: string, alts: string[], explanation: string, en: string, prompt = "Write the bold words in English."): FillBlankExercise => ({ type: "fill-blank", prompt, sentence, answer, altAnswers: alts, en, explanation });
export const fbEs = (sentence: string, answer: string, alts: string[], explanation: string, en: string): FillBlankExercise => fb(sentence, answer, alts, explanation, en, "Escribe en inglés las palabras en negrita.");
export const woEs = (words: string[], translation: string, explanation: string): WordOrderExercise => ({ type: "word-order", prompt: "Ordena las palabras.", words, translation, explanation });
/** A speaking item with its Spanish cue. */
export const Say = (en: string, es: string, why: string): SpeakExercise => say(en, why, `Say it in English: «${es}»`);
export const SayEs = (en: string, es: string, why: string): SpeakExercise => say(en, why, `Dilo en inglés: «${es}»`);
/** The hand-written unit check: 18 new questions, an at-a-glance table, then the unit's writing task. */
export const enCheck = (items: Exercise[], glance: LessonTable): Op => (l) => {
  const out = unitCheck(["Eighteen new questions on the whole unit, none copied from the lessons. Four are heard and three are spoken. The unit's writing task comes last."], items, [glance])(l);
  return { ...out, sections: [{ ...out.sections[0], heading: "The unit in one page" }] };
};
export const enCheckEs = (items: Exercise[], glance: LessonTable): Op => (l) => {
  const out = unitCheck(["Dieciocho preguntas nuevas sobre toda la unidad, ninguna copiada de las lecciones. Cuatro se escuchan y tres se dicen en voz alta. La tarea de escritura de la unidad va al final."], items, [glance])(l);
  return { ...out, sections: [{ ...out.sections[0], heading: "La unidad en una página" }] };
};
