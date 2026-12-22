// Synced from cheneygross-afk/lengo:src/lib/grammar/drill-types.ts by scripts/sync-content.mjs -- edit it there, not here.
// Practice drills for the grammar guides: one set of 10 to 12 questions per
// guide (one guide = one concept), shown under the guide on the website and
// in the app. They are extra practice for anyone reading a guide, separate
// from the lessons (which have their own practice built in).
//
// How the drills are organised
// - One file per course and level, beside the guides: Spanish in
//   ./drills-a1.ts ... ./drills-c2.ts (collected in ./drills.ts), other
//   courses in ./<course>-drills-<level>.ts (collected in ./<course>-drills.ts).
//   Japanese files start with "ja-" so they stay web-only like the guides.
// - Each file exports a Record from guide slug to its questions. Every
//   guide gets a set; scripts/qa/grammar-drills.ts checks that each guide
//   has one, that each set has 10 to 12 questions, and that the answers
//   make sense.
//
// Writing a question
// - pick(ask, text, [right, wrong, wrong...], why): multiple choice. The
//   first option is the right one; the screen shuffles them.
// - type(ask, text, [answer, other accepted answers...], why): the learner
//   types the answer. Keep answers short (a word or a short phrase) so a
//   typed answer can be graded fairly.
// - `ask` is the task in plain English ("Ser or estar?", "Make it plural.");
//   leave it "" for the default ("Choose the right answer." / "Type the
//   missing word."). `text` is the sentence in the language, with ___ for
//   the blank: "Mi hermano ___ médico." It may be "" when the ask says it all.
// - `why` is one or two short plain sentences shown after the answer
//   (English; words in the language in "double quotes" outside Spanish).
// - Real names for people (Lucía, Mateo), never letters. No level codes.
// - Spanish: no vosotros except in a guide about vosotros (the screen hides
//   those questions from learners who picked Latin America anyway).

export type DrillPick = {
  kind: "pick";
  /** The task in English ("" = "Choose the right answer."). */
  ask: string;
  /** The sentence in the language, ___ for a blank. */
  text: string;
  /** options[0] is the right answer; shown shuffled. */
  options: string[];
  why: string;
};

export type DrillType = {
  kind: "type";
  /** The task in English ("" = "Type the missing word."). */
  ask: string;
  /** The sentence in the language, ___ for a blank. */
  text: string;
  /** answers[0] is the model answer; any of them is right. */
  answers: string[];
  why: string;
};

export type DrillQuestion = DrillPick | DrillType;

/** Guide slug -> its drill questions. */
export type DrillSet = Record<string, DrillQuestion[]>;

export const DRILL_MIN = 10;
export const DRILL_MAX = 12;

export function pick(ask: string, text: string, options: string[], why: string): DrillPick {
  return { kind: "pick", ask, text, options, why };
}

export function type(ask: string, text: string, answers: string | string[], why: string): DrillType {
  return { kind: "type", ask, text, answers: Array.isArray(answers) ? answers : [answers], why };
}

/** The English task line a question shows. */
export function drillAsk(q: DrillQuestion): string {
  return q.ask || (q.kind === "pick" ? "Choose the right answer." : "Type the missing word.");
}
