// Synced from cheneygross-afk/lengo:src/lib/lessons/types.ts by scripts/sync-content.mjs -- edit it there, not here.
export type MultipleChoiceExercise = {
  type: "multiple-choice";
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  // Wrong-answer notes (CRRT Reintroduce): one short line per option, in
  // option order, saying why that choice is wrong. Shown above the
  // explanation when the learner picks it. Empty or missing = none.
  optionNotes?: string[];
};

export type MultiSelectExercise = {
  type: "multi-select";
  question: string;
  options: string[];
  correctIndexes: number[];
  explanation: string;
};

export type FillBlankExercise = {
  type: "fill-blank";
  prompt: string;
  sentence: string; // use ___ as the blank placeholder
  answer: string;
  hint?: string;
  // English meaning of the whole sentence, with [square brackets] around
  // the words the blank stands for. When present the exercise is asked as
  // a translation ("say the bold words in Spanish") rather than a
  // conjugation drill, and the sentence carries no "(verb, person)" cue.
  en?: string;
  // Other answers that are just as correct as `answer` (e.g. "Llevo" for
  // "Estoy" in "___ trabajando desde esta mañana").
  altAnswers?: string[];
  explanation: string;
};

export type TranslateExercise = {
  type: "translate";
  direction: "es-en" | "en-es";
  prompt: string;
  source: string;
  answer: string;
  altAnswers?: string[];
  explanation: string;
};

export type WordOrderExercise = {
  type: "word-order";
  prompt: string;
  words: string[]; // the correct order; the UI shuffles for display
  translation?: string;
  // Other word orders that are just as correct as `words`, each a
  // rearrangement of the same words.
  altOrders?: string[][];
  explanation: string;
};

export type MatchingExercise = {
  type: "matching";
  instructions: string;
  pairs: { left: string; right: string }[];
  explanation: string;
};

// ---- Listening, speaking and writing ----------------------------------
// These four practise skills the text-only types above can't: hearing
// Spanish without seeing it, saying it, and writing freely.

// A Spanish word or sentence is played (text hidden until answered); the
// learner picks its meaning, or the word they heard, from the options.
export type ListenChooseExercise = {
  type: "listen-choose";
  audio: string; // the Spanish that is spoken
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

// A Spanish sentence is played; the learner types what they hear. Graded
// like any typed Spanish answer (accent slips and small typos pass with
// a note).
export type DictationExercise = {
  type: "dictation";
  audio: string;
  answer?: string; // what counts as right; defaults to `audio`
  altAnswers?: string[];
  explanation: string;
};

// Record-and-compare: the learner hears the model, records themselves,
// plays both back and judges whether they sounded close. The recording
// is never saved. Where the browser can turn speech into text, what
// the learner said is checked against `text` (speakCheck.ts); otherwise
// self-assessed: "close" counts as correct.
export type SpeakExercise = {
  type: "speak";
  text: string; // the Spanish sentence to say
  // Respond aloud: an English cue ("Say it in Spanish: ...") the learner
  // answers out loud before hearing anything. `text` is then the model
  // answer, kept hidden until they've recorded (or tap "Show the answer").
  prompt?: string;
  // Other answers to `prompt` that are just as right as `text` (used when
  // a spoken answer is checked against what the learner said).
  altAnswers?: string[];
  tip?: string; // a pronunciation tip
  explanation: string;
};

// Free writing. With AI feedback available the text gets corrections, a
// rubric check and a 1-5 score; otherwise the model answer and rubric are
// shown as a self-check. Submitting counts as correct either way.
export type WriteExercise = {
  type: "write";
  prompt: string; // the task, in the level's instruction language
  minWords: number;
  maxWords: number;
  rubric: string[]; // what the text should include
  modelAnswer: string;
  explanation: string;
};

// Optional curriculum tags on an exercise (see src/lib/curriculum and
// docs/curriculum-architecture.md). Everything here can also be derived
// -- concepts from the lesson's own tags, skill and difficulty from the
// exercise type -- so it's only written where the derived value is wrong.
export type ExerciseMeta = {
  // Concept ids the question tests (one or more).
  concepts?: string[];
  skill?: "grammar" | "vocabulary" | "reading" | "listening" | "speaking" | "writing" | "pronunciation" | "characters";
  // 1 recognise, 2 produce with support, 3 produce, 4 use in context.
  difficulty?: 1 | 2 | 3 | 4;
  // Set on a copy placed in a generated review or test: the id of the
  // item it was copied from ("zh-greetings#3"), so a learner's answer is
  // credited to the original item and its concepts.
  from?: string;
  // The teaching section (0-based) a practice question belongs to, so a
  // run of misses on it brings back that section ("Let's look again").
  section?: number;
};

export type Exercise = (
  | MultipleChoiceExercise
  | MultiSelectExercise
  | FillBlankExercise
  | TranslateExercise
  | WordOrderExercise
  | MatchingExercise
  | ListenChooseExercise
  | DictationExercise
  | SpeakExercise
  | WriteExercise
) & { meta?: ExerciseMeta };

// What a lesson is for in its level's rhythm (teach, then reinforce and
// drill, with spaced review lessons later). See docs/curriculum-architecture.md.
export type LessonKind = "teach" | "reinforce" | "drill" | "review" | "unit-review" | "level-test" | "skills";

export type LessonExample = { es: string; en?: string };

// A small grid shown on a teaching card: a conjugation table, a "this vs.
// that" comparison, a word list with pictures. A cell starting with "*" is
// highlighted (the irregular or key form); the "*" itself is not shown.
// Keep tables small (a phone screen): about 4 columns and 8 rows at most.
export type LessonTable = {
  caption?: string;
  head: string[];
  rows: string[][];
  /** One short line under the table. */
  note?: string;
};

// One step of a build-it card: a sentence put together a tap at a time
// (hablar -> habl- -> + amos -> hablamos). `note` says what the step did.
export type BuildStep = { text: string; note?: string };

export type LessonSection = {
  heading: string;
  body: string[];
  // An exception to the rule before it ("Watch out"): shown with its own
  // yellow edge so learners see it as the exception, not the rule.
  watchOut?: boolean;
  // A build-it card on the section's last teaching card (see BuildStep).
  build?: BuildStep[];
  // The "Let's look again" card (CRRT Reintroduce), at most 300
  // characters: shown after a learner misses two questions on this
  // section, before two easier questions on it. Missing = the section's
  // heading, tables and first examples are shown again instead.
  reteach?: string;
  examples?: LessonExample[];
  /** Shown on the section's last teaching card, before its examples. */
  tables?: LessonTable[];
  // A short 1-2 question check that appears right after this section, so
  // practice is spread through the lesson instead of dumped at the end.
  checkpoint?: Exercise[];
};

export type Lesson = {
  slug: string;
  // Marks a lesson as extra repetition/practice rather than required,
  // core-path content -- e.g. the Japanese alphabet module's dedicated
  // drill lessons, which teach nothing new and exist purely so spaced
  // repetition doesn't have to be crammed into the lessons that DO teach
  // new characters. Shown as "Lesson N · (optional)" in LessonList and
  // LessonRunner. Never set means required, same as before this existed.
  optional?: boolean;
  // The review lesson at the end of each A1-C2 unit (unit-reviews.ts):
  // a short unit quiz plus listening, speaking and writing practice built
  // from the unit's lessons. Required, but never used for testing out.
  unitReview?: boolean;
  // No "Try it yourself" writing box at the end (e.g. the A1 Sounds of
  // Spanish pronunciation lessons, which end with sound practice instead).
  noTryIt?: boolean;
  // One question in five is spoken, and the 20-question pick keeps those
  // (practiceCap.ts). Every Spanish lesson has this by its level; the new
  // courses of other languages (lessons/redesign/auto.ts) set it here.
  spoken?: boolean;
  // One question in five is heard and not read (listening.ts), and the
  // 20-question pick keeps those (practiceCap.ts). Set on the new Spanish
  // course's lessons.
  heard?: boolean;
  // Set on part 2, 3... of a lesson split to keep every lesson at 30
  // questions or fewer (questionCap.ts): the slug of the lesson it
  // continues, whose part 1 keeps the original slug.
  continues?: string;
  // "JA-Alphabets", "JA-A1", "JA-A2", "JA-B1", "JA-B2", "JA-C1", and "JA-C2" are the hidden
  // Japanese track's pre-A1 hiragana/katakana module and its first four real
  // grammar modules (see src/lib/lessons/ja-alphabets.ts, ja-a1.ts, ja-a2.ts,
  // ja-b1.ts, ja-b2.ts, ja-c1.ts, and ja-c2.ts) -- not
  // CEFR levels, kept in this same union so the shared Lesson/Exercise/
  // LessonRunner machinery works unchanged for them instead of forking a
  // parallel type.
  // "C1/C2" is the separate, still-combined Cosas Coloquiales module
  // (see es-redesign/colloquial.ts) -- the core C1/C2 sequence itself
  // was split into standalone "C1" and "C2" levels.
  // "EN-A1" ... "EN-C2" are the English for Spanish speakers beta track
  // (see en-course.ts), kept here for the same reason.
  // "ZH-Pinyin" and "ZH-A1" ... "ZH-C2" are the Chinese (Mandarin) beta track (see
  // src/lib/lessons/zh/README.md).
  // "FR-A1" ... "FR-C2" and "FR-Culture" are the French course (see
  // fr-course.ts). "PT-A1" ... "PT-C2" are the Brazilian Portuguese course
  // (docs/portuguese-course). "KO-Hangul" and "KO-A1" ... "KO-C2" are the
  // Korean beta (ko-course.ts, docs/korean-course). "IT-A1" ... "IT-C2" and
  // "IT-Culture" are the Italian course (it-course.ts, docs/italian-course).
  // "<XX>-Culture" also holds each language's colloquial module (lessons/colloquial).
  level:
    | "A1" | "A2" | "B1" | "B2" | "C1" | "C2" | "C1/C2"
    | "JA-Alphabets" | "JA-A1" | "JA-A2" | "JA-B1" | "JA-B2" | "JA-C1" | "JA-C2" | "JA-Culture"
    | "EN-A1" | "EN-A2" | "EN-B1" | "EN-B2" | "EN-C1" | "EN-C2" | "EN-Culture"
    | "ZH-Pinyin" | "ZH-A1" | "ZH-A2" | "ZH-B1" | "ZH-B2" | "ZH-C1" | "ZH-C2" | "ZH-Culture"
    | "FR-A1" | "FR-A2" | "FR-B1" | "FR-B2" | "FR-C1" | "FR-C2" | "FR-Culture"
    | "DE-A1" | "DE-A2" | "DE-B1" | "DE-B2" | "DE-C1" | "DE-C2" | "DE-Culture"
    | "PT-A1" | "PT-A2" | "PT-B1" | "PT-B2" | "PT-C1" | "PT-C2" | "PT-Culture"
    | "KO-Hangul" | "KO-A1" | "KO-A2" | "KO-B1" | "KO-B2" | "KO-C1" | "KO-C2" | "KO-Culture"
    | "IT-A1" | "IT-A2" | "IT-B1" | "IT-B2" | "IT-C1" | "IT-C2" | "IT-Culture";
  number: number;
  title: string;
  summary: string;
  // "By the end of this lesson you can..." (the words after "can"): one
  // line naming what the learner will be able to do.
  goal?: string;
  duration: string;
  sections: LessonSection[];
  // The longer, mixed-format review at the end of the lesson.
  exercises: Exercise[];
  // ---- Curriculum tags (optional; see src/lib/curriculum) ----
  kind?: LessonKind;
  // Concept ids this lesson introduces (teach lessons).
  teaches?: string[];
  // Concept ids this lesson practises or reviews (every other kind).
  reviews?: string[];
  // Concepts used here as fixed phrases before they're taught (e.g. 很 in
  // 认识你很高兴 before adjective sentences) -- allowed by the leak check.
  previews?: string[];
  // The named format of a reinforce/drill/review lesson ("Pattern practice").
  format?: string;
  // "authored"; "generated:<spec id>" for a lesson drafted from a spec;
  // "assembled:<kind>" for one built from the item bank at build time
  // (spaced reviews, unit reviews, level tests -- src/lib/curriculum/assemble.ts).
  source?: string;
};
