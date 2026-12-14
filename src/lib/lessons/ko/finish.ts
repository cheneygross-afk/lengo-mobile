// Synced from cheneygross-afk/lengo:src/lib/lessons/ko/finish.ts by scripts/sync-content.mjs -- edit it there, not here.
// The frame every served Korean lesson gets (Claude's unit audits with
// Ricardo Torres's rubric, 2026-12-03; analysis in the project's Claude
// Docs, "Korean course: analysis before the revamp"). The Chinese and
// Japanese courses have the same frame (zh/finish.ts, ja/finish.ts).
// Nothing here writes new teaching or changes how answers are checked: it
// reuses what each lesson already says.
//
// - A goal ("By the end of this lesson you can ...") on every lesson:
//   hand-written ones (fixes.ts) first, then the summary when it reads as
//   one, then one from the lesson's title.
// - One question in five is heard (up to 4 of 20): "What does it mean?"
//   with a one-feature twin among the options, and dictation, made from
//   the lesson's own sentences.
// - One question in five is spoken (up to 4 of 20): sentences the lesson
//   asks the learner to write in Korean, said out loud instead.
// - A warm-up of two or three questions from earlier units opens each new
//   topic after a level's first unit.
// - American spelling in the English (the course was written in British
//   English; the site's other courses use American).
import type { DictationExercise, Exercise, Lesson, LessonSection, ListenChooseExercise, SpeakExercise } from "../types";
import { englishTwins, isListening, listenTarget } from "../listening";
import { speakTarget } from "../speaking";
import { stageOf, familyOf } from "../lessonFlow";
import { MAX_LESSON_QUESTIONS } from "../questionCap";
import { american as baseAmerican } from "../americanEnglish";
import { splitCard } from "../cards";
import { BAD_SWAP, DOUBLE_NEG, GENDER } from "../twinFilters";
import { KO_GOALS, KO_LESSON_FIXES, HANGUL_CHECK } from "./fixes";

const plainJa = (t: string) => t;

// American English the shared list (americanEnglish.ts) leaves alone because
// the words mean other things in the Chinese and Japanese courses. Korean
// 명절 and 휴일 stay "holiday"; 방학 and 휴가 are a break or a vacation.
const KO_SPELL: [RegExp, string | ((m: string, a?: string) => string)][] = [
  [/\b(studio|one-room|two-room|high-rise|rented|shared|new|small|tiny|basement|rooftop) flat\b/g, "$1 apartment"],
  [/\b(my|your|his|her|our|their|this|each|\w+'s|rent a|rents a|renting a|find a|found a|in a) flat\b(?! (vowel|line|no\b|refusal|verdict|claim|fact|statement|tone|voice))/g, "$1 apartment"],
  [/\bflat (\d{3,4})\b/g, "apartment $1"], [/\bflat (above|below|upstairs|downstairs|next door)\b/g, "apartment $1"], [/\bflats\b/g, "apartments"], [/\bflatmate/g, "roommate"],
  [/\bNew Flat\b/g, "New Apartment"], [/\blost-property (office|desk)\b/g, "lost-and-found $1"], [/\blost property\b/g, "lost and found"], [/\b(an? )?TOPIK(?: II| I)?-style\b/g, (_m: string, a?: string) => (a ? "an exam-style" : "exam-style")],
  [/\ba lift home\b/g, "a ride home"], [/\blift (inspection|maintenance|replacement|buttons?|doors?)\b/g, "elevator $1"], [/\bLift (inspection|maintenance|replacement|buttons?|doors?)\b/g, "Elevator $1"],
  [/\b(the|The|broken|a broken|by|to the) lift\b(?! (your|it|this|that|the|a|up|his|her|my)\b)/g, "$1 elevator"], [/\b(Some|the|The|both|two) lifts\b/g, "$1 elevators"],
  [/\b([Ii])n the school holidays\b/g, "$1n the school break"], [/\bschool holidays?\b/g, "school break"], [/\bIn the holidays\b/g, "During the break"], [/\bin the holidays\b/g, "during the break"],
  [/\bThe holidays start\b/g, "The break starts"], [/\bHoliday Plans\b/g, "Vacation Plans"], [/\bholiday plans\b/g, "vacation plans"], [/\b([Mm])y holiday is\b/g, "$1y vacation is"], [/\bwants a holiday\b/g, "wants a vacation"],
  [/\bholiday (rental|house|home)\b/g, "vacation $1"], [/\bsummer holidays?\b/g, "summer vacation"], [/\bwinter holidays?\b/g, "winter vacation"], [/\bSummer Holidays?\b/g, "Summer Vacation"], [/\bWinter Holidays?\b/g, "Winter Vacation"],
  [/\b([Pp])ower cut(s?)\b/g, "$1ower outage$2"], [/\b([Ww])ater cut(s?)\b/g, "$1ater outage$2"], [/(?<!real )\bestate agent/g, "real estate agent"], [/\bwashbasin\b/g, "sink"],
  [/\bmobile phone/g, "cell phone"], [/\bMobile phone/g, "Cell phone"], [/\bpostcode/g, "zip code"], [/\btrousers\b/g, "pants"], [/\bcrisps\b/g, "chips"], [/\baeroplane/g, "airplane"],
  [/\bcar park\b/g, "parking lot"], [/\bshop assistant/g, "sales clerk"], [/\bneighbourhood/g, "neighborhood"], [/\bNeighbourhood/g, "Neighborhood"],
  [/\bfortnight\b/g, "two weeks"], [/\bwhilst\b/g, "while"], [/\btimetable/g, "schedule"], [/\bTimetable/g, "Schedule"],
  [/\b([Ww])here's the toilet\b/g, "$1here's the restroom"], [/\bwhere the toilet is\b/g, "where the restroom is"], [/\b(is|to|use) the toilet\b(?! (paper|seat|bowl))/g, "$1 the restroom"],
  [/\bpupils\b/g, "students"], [/\bpupil\b/g, "student"], [/\b(new|my|your|his|her) trainers\b/g, "$1 sneakers"], [/\b(watch|see|watched|saw|watching|seeing|seen) (a|that|the|this) film\b/g, "$1 $2 movie"],
  [/\bfilms\b/g, "movies"], [/\b(what|What|which|Which) film\b/g, "$1 movie"], [/\bfilm\b/g, "movie"], [/\bFilm\b/g, "Movie"], [/\b(a|the|this|that|Korean|new|good|favorite|scary|sad|old) film\b/g, "$1 movie"],
  [/\brubbish\b/g, "trash"], [/\bRubbish\b/g, "Trash"], [/\bpavement\b/g, "sidewalk"], [/\bbiscuit(s?)\b/g, "cookie$1"], [/\bchemist's\b/g, "pharmacy"], [/\bpetrol\b/g, "gas"], [/\blorry\b/g, "truck"],
];
const american = (t: string) => {
  let out = baseAmerican(t);
  if (!out) return out;
  for (const [re, to] of KO_SPELL) out = typeof to === "string" ? out.replace(re, to) : out.replace(re, to);
  return out;
};


const JA = /[ᄀ-ᇿ㄰-㆏가-힣]/;
const JA_G = /[가-힣]/g;
const jaCount = (t: string) => plainJa(t).match(JA_G)?.length ?? 0;
const norm = (t: string) => plainJa(t).toLowerCase().replace(/[^\p{L}\p{N} ]/gu, "").replace(/\s+/g, " ").trim();
const all = (l: Lesson): Exercise[] => [...l.sections.flatMap((s) => s.checkpoint ?? []), ...l.exercises];

function hash(t: string): number {
  let h = 2166136261;
  for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 16777619);
  return h >>> 0;
}
function place<T>(right: T, others: T[], key: string): { options: T[]; correctIndex: number } {
  const at = hash(key) % (others.length + 1);
  const options = [...others];
  options.splice(at, 0, right);
  return { options, correctIndex: at };
}

// ---------------------------------------------------------------- goals

const VERB = /^(Learn|Use|Say|Ask|Tell|Talk|Read|Write|Practi[cs]e|Listen|Translate|Review|Describe|Choose|Build|Count|Give|Make|Order|Introduce|Master|Spot|Find|Fix|Name|Compare|Explain|Answer|Understand|Recogni[sz]e|Combine|Form|Express|Switch|Pick|Put|Turn|Change|Get|Handle|Hold|Meet|Tackle|Test|Check|Drill|Mix|Plan|Follow|Show|Argue|Discuss|Present|Report|Summari[sz]e|Recall|Hear|Type|Place|Fill|Join|Link|Catch|Decline|Refuse|Accept|Thank|Apologi[sz]e|Greet|Invite|Book|Buy|Shop|Pay|Bargain|Complain|Agree|Disagree|Persuade|Negotiate|Interview|Analy[sz]e|Interpret|Mediate|Paraphrase|Rewrite|Draft|Edit|Quote|Cite|Debate|Narrate|Retell|Predict|Contrast|Weigh|Reason|Infer|Skim|Scan|Pronounce|Spell|Split|Tell apart|Conjugate|Point|Refer|Respond|Request|Offer|Suggest|Warn|Apply|Run|Keep|Go|Take|Set|See|Write|Look|Shift|Soften|Hedge|Flag|Distinguish|Decode|Parse|Add|Mark|Bring|End|Drop|Know|Produce|Shorten|Stack|Act|Rule|Draw|Pass|Move|Raise|Lower|Sound|Speak|Connect|Navigate|Open|Close|Start|Finish|Begin|Wrap|Round|Sum|Polish|Notice|Avoid|Cover|Deal|Work|Help|Visit|Rent|Call|Phone|Email|Text|Separate|Sort|Recogni[sz]e|Identify|Catch|Pick up|Read and|Listen and|Talk about|Write about|Know when|Turn down|Set up|Sign|Fill in|Fill out|Look up|Look for|Carry|Hedge|Frame|Open and|Signal|Mark off|Grade|Rank|Rate|Judge|Assess|Evaluate|Summon|Imagine|Guess|Estimate|Count|Measure|Weigh up|Size up)\b/;
// Names stay capitalized: Korean, Korea, Seoul, English.
const PROPER = /^(Korean|Korea|Seoul|Busan|Daegu|Incheon|Gwangju|Daejeon|Jeju|Gyeongsang|Jeolla|Chungcheong|Gangwon|Gyeonggi|Hangul|Hanja|Joseon|Goryeo|Silla|Baekje|Goguryeo|Sejong|English|Chinese|Japanese|Japan|China|TOPIK|Sino-Korean|Konglish|Chuseok|Seollal|North|South|Mr\.|Ms\.|K-pop|K-drama|KTX|Han|Middle)\b/;
const lowerFirst = (s: string) => (PROPER.test(s) || /^[A-Z]{2}/.test(s) || !/^[A-Z]/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1));
const firstSentence = (s: string) => (s.match(/^.+?[.!?](?=\s|$)/)?.[0] ?? s).trim();

function plainTitle(t: string): string {
  return t
    .replace(/,? Part \d+ of \d+$/, "")
    .replace(/^(Drill|Extra Practice|Pattern Practice|Substitution|Error Hunt|Dialogue|Mission|Reading|Listening|Speed Round|Spiral Review|Review|Practice|Unit \d+ Review):\s*/i, "")
    .trim();
}

/** The goal a lesson shows; templated ones (from the title) are what the unit audits replace. */
export function koGoalFor(l: Lesson, unitTitle: string, unitNo: number): string | undefined {
  const own = KO_GOALS[l.slug] ?? KO_GOALS[l.slug.replace(/-part-\d+$/, "")];
  if (own) return own;
  if (l.goal) return undefined;
  const s = firstSentence((l.summary ?? "").trim()).replace(/[.]$/, "");
  if (s && s.length <= 220 && VERB.test(s)) return lowerFirst(s) + ".";
  if (l.unitReview) return `show you can use what Unit ${unitNo}, ${unitTitle}, taught: choose, write, hear and say it.`;
  const topic = plainTitle(l.title).replace(/\b[A-Z][a-z]+\b/g, (w) => (PROPER.test(w) ? w : w.toLowerCase()));
  return /^(Practice|Extra Practice|Drill|Review)/i.test(l.title)
    ? `use ${lowerFirst(topic)} without help, from choosing the right form to writing whole sentences.`
    : `use ${lowerFirst(topic)} in your own Korean sentences.`;
}

// ---------------------------------------------------------------- listening

type Src = { ja: string; en?: string; key: string };

function fromExample(es: string, en?: string): Src | null {
  if (!JA.test(es) || es.includes("✗")) return null;
  es = es.replace(/^\s*✓\s*/, "").trim();
  const meaning = en?.split(" -- ").pop()?.replace(/\s*\([^)]*\)/g, "").trim();
  return { ja: es, en: meaning && !JA.test(meaning) ? meaning : undefined, key: norm(es) };
}

const NOT_PRODUCE = /correct|fix|rewrite|change|make (it|this)|turn|convert|transform|plain form|polite form|negative|past/i;
function fromExercise(e: Exercise): Src | null {
  if (e.type === "translate" && e.direction === "en-es" && JA.test(e.answer) && !JA.test(e.source) && !NOT_PRODUCE.test(e.prompt ?? "")) {
    return { ja: e.answer.trim(), en: e.source.replace(/\s*\([^)]*\)/g, "").trim(), key: norm(e.answer) };
  }
  if (e.type === "fill-blank" && JA.test(e.answer) && e.sentence.split("___").length === 2) {
    const ja = e.sentence.replace(/\s*[（(][^）)]*[A-Za-z][^）)]*[）)]\s*/g, "").replace("___", e.answer).trim();
    const gloss = e.sentence.match(/[（(]([^）)]*[A-Za-z][^）)]*)[）)]/)?.[1];
    const en = (e.en ?? gloss)?.replace(/[[\]]/g, "").replace(/\s*\([^)]*\)/g, "").trim();
    return { ja, en: en || undefined, key: norm(ja) };
  }
  if (e.type === "translate" && e.direction === "es-en" && JA.test(e.source) && !JA.test(e.answer)) {
    return { ja: e.source.trim(), en: e.answer.replace(/\s*\([^)]*\)/g, "").trim(), key: norm(e.source) };
  }
  return null;
}

// Sentences a learner can't fairly hear and type: blanks, slashes, digits, arrows, Latin letters in the Korean.
const AVOID = /[_/[\]→=…*\d０-９~〜]|\.\.\.|--|——|[A-Za-z]/;

function sources(l: Lesson): Src[] {
  const ex: Src[] = [];
  for (const s of l.sections) for (const e of s.examples ?? []) {
    const x = fromExample(e.es, e.en);
    if (x) ex.push(x);
  }
  const fromItems = all(l).map(fromExercise).filter((x): x is Src => !!x);
  const out: Src[] = [];
  const keys = new Set<string>();
  for (const s of [...ex, ...fromItems]) {
    if (keys.has(s.key) || AVOID.test(plainJa(s.ja)) || jaCount(s.ja) < 4 || jaCount(s.ja) > 45) continue;
    if (s.en && (/^\s*\d+[.)]/.test(s.en) || /:\s*$/.test(s.en))) s.en = undefined;
    keys.add(s.key);
    out.push(s);
  }
  return out;
}

// He and she: Korean usually leaves the person out, so a twin that only swaps them can't be heard.
function jaEnglishTwins(en: string): string[] {
  return englishTwins(en).filter((t) => GENDER(t) !== GENDER(en) && !DOUBLE_NEG.test(t) && !BAD_SWAP(en, t) && !/\b(not|n't)\b[^.?!]*\btoo\b|n't\b[^.?!]*\btoo\b/i.test(t));
}
const said = (en: string) => `"${en.trim().replace(/[.]$/, "")}${/[?!]$/.test(en.trim()) ? "" : "."}"`;
const overlap = (a: string, b: string) => {
  const A = new Set(a.toLowerCase().split(/\W+/)), B = new Set(b.toLowerCase().split(/\W+/));
  let n = 0;
  for (const x of A) if (B.has(x)) n++;
  return n / Math.max(1, new Set([...A, ...B]).size);
};

function meaningItem(s: Src, pool: Src[]): ListenChooseExercise | null {
  if (!s.en) return null;
  const seen = new Set([s.en.toLowerCase()]);
  const others: string[] = [];
  for (const t of jaEnglishTwins(s.en)) if (!seen.has(t.toLowerCase())) { seen.add(t.toLowerCase()); others.push(t); }
  if (!others.length) return null;
  const ranked = pool.filter((p) => p.en && p.key !== s.key).sort((a, b) => overlap(b.en!, s.en!) - overlap(a.en!, s.en!) || hash(a.key) - hash(b.key));
  for (const p of ranked) {
    if (others.length === 3) break;
    if (seen.has(p.en!.toLowerCase())) continue;
    seen.add(p.en!.toLowerCase());
    others.push(p.en!);
  }
  if (others.length < 3) return null;
  return { type: "listen-choose", audio: s.ja, question: "Listen. What does it mean?", ...place(s.en, others, s.key), explanation: `You heard: ${s.ja}: ${said(s.en)}` };
}

function dictationItem(s: Src): DictationExercise {
  return { type: "dictation", audio: s.ja, explanation: `You heard: ${s.ja}${s.en ? `: ${said(s.en)}` : "."} Spacing is not checked.` };
}

const skipsFrame = (l: Lesson) => !!l.unitReview;

function withHeard(l: Lesson): Lesson {
  if (skipsFrame(l)) return l;
  const items = all(l);
  const have = items.filter(isListening).length;
  const saidNow = items.filter((e) => e.type === "speak").length;
  const finalCount = (k: number) => items.length + k + Math.max(0, speakTarget(Math.min(20, items.length + k)) - saidNow);
  let need = 0;
  while (need < 6 && have + need < listenTarget(Math.min(20, finalCount(need)))) need++;
  const produce = items.filter((e) => stageOf(e) === "run" || (e.type === "translate" && ["transform", "spot-error"].includes(familyOf(e)))).length;
  if (produce * 4 >= items.length) need = Math.min(need, produce * 4 - items.length);
  if (need <= 0) return l;
  const spoken = new Set(items.flatMap((e) => (e.type === "speak" ? [norm(e.text)] : [])));
  const already = new Set(items.flatMap((e) => (isListening(e) ? [norm((e as DictationExercise | ListenChooseExercise).audio)] : [])));
  const pool = sources(l);
  const fresh = pool.filter((s) => !spoken.has(s.key) && !already.has(s.key));
  const added: Exercise[] = [];
  let turn = hash(l.slug) % 2;
  for (const s of fresh) {
    if (need <= 0) break;
    added.push(turn % 2 === 0 ? meaningItem(s, pool) ?? dictationItem(s) : dictationItem(s));
    turn++;
    need--;
  }
  if (!added.length) return l;
  return { ...l, exercises: [...l.exercises, ...added.map((e, i) => ({ ...e, meta: { ...e.meta, from: `${l.slug}#heard-${i + 1}` } }))] };
}

// --------------------------------------------------------------- speaking

function withSpoken(l: Lesson): Lesson {
  if (skipsFrame(l)) return l;
  const items = all(l);
  const spoken = new Set(items.flatMap((e) => (e.type === "speak" ? [norm(e.text)] : [])));
  const heard = new Set(items.flatMap((e) => (isListening(e) ? [norm((e as DictationExercise).audio)] : [])));
  let need = 0;
  while (need < 6 && spoken.size + need < speakTarget(Math.min(20, items.length + need))) need++;
  if (need <= 0) return l;
  const added: SpeakExercise[] = [];
  for (const e of [...items].reverse()) {
    if (need <= 0) break;
    if (e.type !== "translate" || e.direction !== "en-es" || !JA.test(e.answer) || JA.test(e.source)) continue;
    if (NOT_PRODUCE.test(e.prompt ?? "") || familyOf(e) !== "produce") continue;
    if (AVOID.test(plainJa(e.answer)) || jaCount(e.answer) < 3 || jaCount(e.answer) > 40) continue;
    const k = norm(e.answer);
    if (spoken.has(k) || heard.has(k)) continue;
    spoken.add(k);
    const alts = (e.altAnswers ?? []).filter((a) => JA.test(a));
    added.push({
      type: "speak",
      text: e.answer,
      prompt: `Say it in Korean: "${e.source}"`,
      ...(alts.length ? { altAnswers: alts } : {}),
      explanation: `One way to say it: ${e.answer} ${e.explanation ?? ""}`.trim(),
    });
    need--;
  }
  // Still short: the lesson's own sentences (its examples first), read aloud.
  for (const s of sources(l)) {
    if (need <= 0) break;
    if (spoken.has(s.key) || heard.has(s.key)) continue;
    spoken.add(s.key);
    added.push({ type: "speak", text: s.ja, explanation: `${s.ja}${s.en ? `: ${said(s.en)}` : ""}` });
    need--;
  }
  return added.length ? { ...l, exercises: [...l.exercises, ...added.map((e, i) => ({ ...e, meta: { from: `${l.slug}#said-${i + 1}` } }))] } : l;
}

// ---------------------------------------------------------------- warm-up

export const WARM_UP_HEADING = "Warm-up: from earlier units";
const NEEDS_ITS_LESSON = /dialogue|exchange|passage|the text|the story|the scene|above|the notes|the message|the email|this lesson|the card|the table|the notice|the article|the letter|the conversation|the speaker|you heard|listen|listed|according to|the sign|the menu|the ad\b|the report|the poster|the chart|the form|the recipe|the schedule|the timetable|the map|the photo|the picture|mentioned|which statement|true\?|not true|the writer|the author|the reading/i;
const textOf = (e: Exercise) => ("prompt" in e && e.prompt ? e.prompt : "") + " " + ("question" in e && e.question ? e.question : "") + " " + ("instructions" in e ? e.instructions : "");
const travels = (e: Exercise) =>
  !NEEDS_ITS_LESSON.test(textOf(e)) &&
  (e.type === "fill-blank" || (e.type === "word-order" && e.words.length >= 4) || e.type === "multiple-choice" || (e.type === "translate" && e.direction === "en-es" && familyOf(e) === "produce"));
/** A lesson that opens a new topic: not a practice, review or second part. */
const opensTopic = (l: Lesson) => !l.optional && !l.unitReview && !/,? Part [2-9] of \d+$/.test(l.title) && !/^(Practice|Review|Extra Practice|Drill)\b/i.test(l.title);

function warmUp(prior: Lesson[][], slug: string): Exercise[] {
  const out: Exercise[] = [];
  [1, 2, 4].forEach((b, k) => {
    const unit = prior[prior.length - b];
    if (!unit?.length) return;
    const pool = unit.flatMap((l) => l.exercises.map((e, i) => ({ e, from: `${l.slug}#${i}` }))).filter((x) => travels(x.e));
    if (!pool.length) return;
    const want = k === 0 ? pool.filter((x) => x.e.type === "translate") : pool.filter((x) => x.e.type !== "translate");
    const from = want.length ? want : pool;
    const pick = from[hash(slug + b) % from.length];
    out.push({ ...pick.e, meta: { ...pick.e.meta, from: pick.e.meta?.from ?? pick.from, section: undefined } });
  });
  return out;
}

// --------------------------------------------------------- American English

function americanLesson(l: Lesson): Lesson {
  const ex = (e: Exercise): Exercise => {
    const o: Record<string, unknown> = { ...e };
    for (const k of ["question", "prompt", "explanation", "instructions", "hint", "en", "translation", "tip"]) if (typeof o[k] === "string") o[k] = american(o[k] as string);
    if (e.type === "multiple-choice" || e.type === "multi-select" || e.type === "listen-choose") o.options = e.options.map((x) => (JA.test(x) ? x : american(x)));
    if (e.type === "translate") o[e.direction === "en-es" ? "source" : "answer"] = american(e.direction === "en-es" ? e.source : e.answer);
    if (e.type === "translate" && e.direction !== "en-es" && e.altAnswers) o.altAnswers = e.altAnswers.map((x) => (JA.test(x) ? x : american(x)));
    if (e.type === "write") o.rubric = e.rubric.map(american);
    if (e.type === "matching") o.pairs = e.pairs.map((p) => ({ left: JA.test(p.left) ? p.left : american(p.left), right: JA.test(p.right) ? p.right : american(p.right) }));
    return o as Exercise;
  };
  const sec = (s: LessonSection): LessonSection => ({
    ...s,
    heading: american(s.heading),
    body: s.body.map(american).flatMap(splitCard),
    ...(s.examples ? { examples: s.examples.map((x) => ({ ...x, ...(x.en !== undefined ? { en: american(x.en) } : {}) })) } : {}),
    ...(s.tables ? { tables: s.tables.map((t) => ({ ...t, caption: t.caption && american(t.caption), head: t.head.map(american), rows: t.rows.map((r) => r.map(american)), note: t.note && american(t.note) })) } : {}),
    ...(s.checkpoint ? { checkpoint: s.checkpoint.map(ex) } : {}),
  });
  return { ...l, title: american(l.title), summary: american(l.summary), ...(l.goal ? { goal: american(l.goal) } : {}), sections: l.sections.map(sec), exercises: l.exercises.map(ex) };
}

// The frame never splits a lesson: a lesson that held 30 questions or
// fewer still does (questionCap.ts splits above 30). Recognition questions
// make room, latest first; then the frame's own added ones; then the warm-up.
function fitParts(l: Lesson, before: Set<Exercise>, authored: number): Lesson {
  // One place is kept for the writing task some lessons get later (unitWriting.ts).
  const limit = Math.max(MAX_LESSON_QUESTIONS - 1, authored);
  let over = all(l).length - limit;
  if (over <= 0) return l;
  const spare = l.exercises
    .map((e, i) => ({ e, i }))
    .filter(({ e }) => before.has(e) && stageOf(e) === "crawl" && !isListening(e))
    .sort((a, b) => b.i - a.i);
  const drop = new Set<Exercise>();
  for (const { e } of spare) {
    if (over <= 0) break;
    drop.add(e);
    over--;
  }
  for (const e of [...l.exercises].reverse()) {
    if (over <= 0) break;
    if (before.has(e) || drop.has(e)) continue;
    drop.add(e);
    over--;
  }
  let out: Lesson = { ...l, exercises: l.exercises.filter((e) => !drop.has(e)) };
  if (over > 0 && out.sections[0]?.heading === WARM_UP_HEADING) {
    const keep = Math.max(0, (out.sections[0].checkpoint?.length ?? 0) - over);
    out = { ...out, sections: keep >= 2 ? [{ ...out.sections[0], checkpoint: out.sections[0].checkpoint!.slice(0, keep) }, ...out.sections.slice(1)] : out.sections.slice(1) };
  }
  return out;
}

// ------------------------------------------------------------------ finish

/** One lesson with the frame added. `prior` holds the practice lessons of
 * the level's earlier units, one array per unit. */
export function finishKoreanLesson(l: Lesson, unitTitle: string, unitNo: number, prior: Lesson[][]): Lesson {
  const fix = KO_LESSON_FIXES[l.slug];
  if (fix) l = fix(l);
  l = americanLesson(l);
  const goal = koGoalFor(l, unitTitle, unitNo);
  if (goal) l = { ...l, goal: american(goal.replace(/\s+/g, " ")) };
  const authored = all(l).length;
  if (opensTopic(l) && prior.length) {
    const w = warmUp(prior, l.slug);
    if (w.length >= 2) l = { ...l, sections: [{ heading: WARM_UP_HEADING, body: [`${w.length === 3 ? "Three" : "Two"} quick questions from earlier units before the new idea.`], checkpoint: w }, ...l.sections] };
  }
  const before = new Set(all(l));
  const done = fitParts(withSpoken(withHeard(l)), before, authored);
  // Marked so the 20-question pick (practiceCap.ts) keeps the heard and said items.
  return skipsFrame(done) ? done : { ...done, heard: true, spoken: true };
}

/** American English for the writing tasks added after the level is built
 * (unitWriting.ts): every other text already passed americanLesson. */
export function americanWriting(lessons: Lesson[]): Lesson[] {
  const w = (e: Exercise): Exercise => (e.type === "write" ? { ...e, prompt: american(e.prompt), explanation: american(e.explanation), rubric: e.rubric.map(american) } : e);
  return lessons.map((l) => ({ ...l, sections: l.sections.map((s) => (s.checkpoint ? { ...s, checkpoint: s.checkpoint.map(w) } : s)), exercises: l.exercises.map(w) }));
}

/** The Hangul module with its audit fixes, goals and closing check. */
export function finishHangul(lessons: Lesson[]): Lesson[] {
  return [...lessons, ...(HANGUL_CHECK ? [HANGUL_CHECK] : [])].map((l) => {
    const fix = KO_LESSON_FIXES[l.slug];
    if (fix) l = fix(l);
    l = americanLesson(l);
    const own = (KO_GOALS[l.slug] ?? (l.summary ?? "").replace(/^You'll be able to /, "")).replace(/ -- /g, ": ");
    return { ...l, goal: american(own.charAt(0).toLowerCase() + own.slice(1)) };
  });
}

export { american };
