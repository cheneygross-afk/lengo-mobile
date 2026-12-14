// Synced from cheneygross-afk/lengo:src/lib/lessons/ja/fixes/c2x.ts by scripts/sync-content.mjs -- edit it there, not here.
// Mastery (C2) units first left for a native reader (classical grammar U2-8,
// dialects and role language U12-15, honorific edge cases U21, kanji beyond
// the everyday list U29), 2026-12-06. Same pattern as fixes/c2.ts: a table in
// each teaching lesson and a hand-written unit check. To keep new language out
// of these units until a native reader has been through them, the tables only
// lay out forms the lessons already teach, and the check items are built from
// sentences already on the unit's teaching cards (never asked before) plus
// questions about how the forms work.
import type { Exercise, Lesson } from "../../types";
import { fix, table, tbl, mc, pairs, wo, unitCheck, dict, hear, say, tr, fb } from "../patch";

const Say = (ja: string, en: string, why: string) => say(ja, why, `Say it in Japanese: "${en}"`);
const intro = (n: number, what: string) => [`Eighteen new questions on all of Mastery Unit ${n}: ${what}. Four are heard and three are said, then the writing task.`];

export const C2X_GOALS: Record<string, string> = {};
export const C2X_FIXES: Record<string, (l: Lesson) => Lesson> = {};
// Furigana for the grammar terms these units use, added wherever a term is
// written bare (outside an existing {kanji|reading}).
const TERMS: [string, string][] = [
  ["未然形", "みぜんけい"], ["連用形", "れんようけい"], ["終止形", "しゅうしけい"], ["連体形", "れんたいけい"], ["已然形", "いぜんけい"], ["命令形", "めいれいけい"],
  ["上二段", "かみにだん"], ["下二段", "しもにだん"], ["上一段", "かみいちだん"], ["下一段", "しもいちだん"], ["四段", "よだん"],
  ["音便", "おんびん"],
  ["未然", "みぜん"], ["連用", "れんよう"], ["終止", "しゅうし"], ["連体", "れんたい"], ["已然", "いぜん"], ["命令", "めいれい"], ["変", "へん"],
];
const TERM_RE = new RegExp(TERMS.map(([k]) => k).join("|"), "g");
const READING = Object.fromEntries(TERMS);
export const ruby = (s: string): string =>
  s.split(/(\{[^}]*\})/).map((part) => (part.startsWith("{") ? part : part.replace(TERM_RE, (k) => `{${k}|${READING[k]}}`))).join("");
const deep = (v: unknown): unknown => (typeof v === "string" ? ruby(v) : Array.isArray(v) ? v.map(deep) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, ["type", "slug", "heading", "title", "summary"].includes(k) ? x : deep(x)])) : v);
const add = (goals: Record<string, string>, fixes: Record<string, (l: Lesson) => Lesson>) => {
  Object.assign(C2X_GOALS, goals);
  for (const [slug, f] of Object.entries(fixes)) C2X_FIXES[slug] = (l) => deep(f(l)) as Lesson;
};

// ---------------------------------------------------------------- Unit 2
const U2_CHECK: Exercise[] = [
  hear("{雨|あめ}{降|ふ}らば{行|ゆ}かじ。", "Listen. What does the speaker mean?", ["If it rains, I won't go.", "Since it is raining, I won't go.", "It rained, so I didn't go.", "Even if it rains, I'll go."], "{降|ふ}ら + ば: the 未然形 makes a hypothesis."),
  hear("{住|す}めば{都|みやこ}。", "Listen. What does the proverb say?", ["Wherever you live becomes home.", "The capital is the best place to live.", "Don't move to the capital.", "Home is far away."], "{住|す}め + ば: 已然形, a real condition."),
  hear("{秋|あき}の{夕暮|ゆうぐ}れはいとあはれなり。", "Listen. What is being said?", ["Autumn evenings are deeply moving.", "Autumn evenings are cold.", "It is a dream on an autumn evening.", "I wait for autumn evenings."], "あはれなり: a ナリ adjectival verb; read あわれなり."),
  dict("{流|なが}るる{水|みず}は{帰|かえ}らず。", ["ながるるみずはかえらず。"], "{流|なが}るる: the 連体形 of 下二段 {流|なが}る."),
  mc("Which base comes before ず?", ["{未然形|みぜんけい}: {書|か}か", "{連用形|れんようけい}: {書|か}き", "{已然形|いぜんけい}: {書|か}け", "{終止形|しゅうしけい}: {書|か}く"], "ず follows the 未然形."),
  mc("{花|はな}ぞ{咲|さ}く. Why {咲|さ}く here and not the 終止形?", ["ぞ requires the 連体形.", "ぞ requires the 已然形.", "It is a command.", "{咲|さ}く is irregular."], "{係|かか}り{結|むす}び: ぞ, なむ, や, か take the 連体形; こそ takes the 已然形."),
  mc("Which is the 連体形 of {起|お}く (上二段)?", ["{起|お}くる", "{起|お}く", "{起|お}きよ", "{起|お}か"], "Two-row verbs add る before a noun: {起|お}くる{人|ひと}."),
  mc("How is かうべ read?", ["こうべ", "かうべ", "かべ", "こべ"], "a + u merges into ō."),
  mc("Which verb is ナ変?", ["{死|し}ぬ", "{見|み}る", "{来|く}", "あり"], "Only {死|し}ぬ and {往|い}ぬ are ナ変."),
  mc("{堂々|どうどう}たる{態度|たいど}: which class is {堂々|どうどう}たり?", ["タリ adjectival verb", "ナリ adjectival verb", "ク adjective", "サ変 verb"], "タリ forms survive as 〜たる before nouns."),
  mc("{笛|ふえ}の{音|ね}すなり. What does なり add here?", ["I hear (by sound) that...", "It is a dream.", "It is quiet.", "Let us..."], "なり after the 終止形 reports something heard."),
  pairs("Match the verb to its class.", [["{咲|さ}く", "四段"], ["{起|お}く", "上二段"], ["{受|う}く", "下二段"], ["{見|み}る", "上一段"]], "Test with ず: {咲|さ}かず, {起|お}きず, {受|う}けず, {見|み}ず."),
  wo(["{備|そな}えあれば", "{憂|うれ}い", "なし。"], "Be prepared and you'll have nothing to fear.", "あれ + ば: 已然形, a real condition."),
  tr("If you don't enter the tiger's den, you won't get its cub.", "{虎穴|こけつ}に{入|い}らずんば{虎子|こじ}を{得|え}ず。", ["こけつにいらずんばこじをえず。"], "ずんば = ず + は: \"if not\".", "Write the proverb in Japanese."),
  fb("{夜|よる}___ば{火|ひ}をおこす。", "{寒|さむ}けれ", ["さむけれ"], "{寒|さむ}けれ + ば: the 已然形 of a ク adjective.", "Complete: since the night is cold, I light a fire."),
  Say("{祇園精舎|ぎおんしょうじゃ}の{鐘|かね}の{声|こえ}、{諸行無常|しょぎょうむじょう}の{響|ひび}きあり。", "The bell of the Gion monastery tolls the impermanence of all things.", "The opening of the Tale of the Heike."),
  Say("{月|つき}こそ{出|い}づれ。", "The moon is the one that rises.", "こそ ends in the 已然形 {出|い}づれ."),
  say("{親|した}しき{仲|なか}にも{礼儀|れいぎ}あり。", "シク 連体形 {親|した}しき.", "Say the proverb in Japanese: \"Even between close friends, courtesy is due.\""),
];
add(
  {
    "c2-bungo-intro-unit-review": "show you can read the foundations of classical Japanese: historical kana, the six bases, the verb classes, irregular verbs, adjectives and ナリ and タリ forms, by ear, aloud and in writing.",
  },
  {
    "c2-bungo-intro": table("What changes", tbl("Classical and modern side by side", ["Classical", "Modern", "What changed"], [["{昔|むかし}、{男|おとこ}ありけり。", "{昔|むかし}、ある{男|おとこ}がいた。", "あり + けり, the storytelling past"], ["{山|やま}{高|たか}し。", "{山|やま}が{高|たか}い。", "adjectives end in し"], ["{風|かぜ}{吹|ふ}かず。", "{風|かぜ}が{吹|ふ}かない。", "the negative ず"], ["{静|しず}かなる{夜|よる}", "{静|しず}かな{夜|よる}", "なる before a noun"], ["これは{夢|ゆめ}なり。", "これは{夢|ゆめ}だ。", "the copula なり"], ["{月|つき}{出|い}づ。", "{月|つき}が{出|で}る。", "{出|い}づ, two-row verb"]])),
    "c2-historical-kana-1": table("The ハ-row", tbl("Inside a word, ハ-row kana are read as vowels", ["Written", "Read", "Example"], [["は", "わ", "かは → かわ"], ["ひ", "い", "こひ → こい"], ["ふ", "う", "{思|おも}ふ → おもう"], ["へ", "え", "まへ → まえ"], ["ほ", "お", "かほ → かお"]], "At the start of a word the h stays: はな, ひと, ふね.")),
    "c2-historical-kana-2": fix(
      table("ゐ, ゑ", tbl("Old letters and their modern readings", ["Written", "Read", "Example"], [["ゐ", "い", "ゐなか → いなか"], ["ゑ", "え", "こゑ → こえ"], ["を (inside a word)", "お", "をとこ → おとこ"], ["ぢ, づ", "じ, ず", "はぢ → はじ, みづ → みず"], ["くわ, ぐわ", "か, が", "くわじ → かじ"]])),
      table("Long vowels", tbl("Vowel pairs that became long vowels", ["Written", "Read", "Example"], [["あう, あふ", "おう", "あふぎ → おうぎ"], ["かう", "こう", "かうべ → こうべ"], ["えふ", "よう", "けふ → きょう"], ["てふ", "ちょう", "てふてふ → ちょうちょう"], ["やう", "よう", "やうやう → ようよう"]], "First turn an inner ふ into う, then merge the vowels.")),
    ),
    "c2-six-conjugation-forms": fix(
      table("Six bases", tbl("The six bases of {書|か}く", ["Base", "Form", "What follows"], [["{未然形|みぜんけい}", "{書|か}か", "ず, む, ば (if)"], ["{連用形|れんようけい}", "{書|か}き", "けり, て, other verbs"], ["{終止形|しゅうしけい}", "{書|か}く", "ends the sentence"], ["{連体形|れんたいけい}", "{書|か}く", "a noun; after ぞ, なむ, や, か"], ["{已然形|いぜんけい}", "{書|か}け", "ば (since, when), ど, ども; after こそ"], ["{命令形|めいれいけい}", "{書|か}け", "a command"]])),
      table("Two kinds", tbl("Two kinds of ば", ["Form", "Means", "Example"], [["{未然形|みぜんけい} + ば", "if (it hasn't happened)", "{雨|あめ}{降|ふ}らば"], ["{已然形|いぜんけい} + ば", "since, when (it has)", "{雨|あめ}{降|ふ}れば"]])),
    ),
    "c2-yodan-verbs": table("上二段", tbl("The verb classes across the six bases", ["Class", "未然", "連用", "終止", "連体", "已然", "命令"], [["四段 {咲|さ}く", "{咲|さ}か", "{咲|さ}き", "{咲|さ}く", "{咲|さ}く", "{咲|さ}け", "{咲|さ}け"], ["上二段 {起|お}く", "{起|お}き", "{起|お}き", "{起|お}く", "{起|お}くる", "{起|お}くれ", "{起|お}きよ"], ["下二段 {受|う}く", "{受|う}け", "{受|う}け", "{受|う}く", "{受|う}くる", "{受|う}くれ", "{受|う}けよ"], ["上一段 {見|み}る", "{見|み}", "{見|み}", "{見|み}る", "{見|み}る", "{見|み}れ", "{見|み}よ"]], "Add ず to find the class: a-sound 四段, i-sound 上二段, e-sound 下二段.")),
    "c2-practice-bungo-forms": table("Frozen forms", tbl("Classical forms still used today", ["Phrase", "Classical form", "Means"], [["{明|あ}くる{朝|あさ}", "連体形 of {明|あ}く", "the next morning"], ["{過|す}ぐる{日|ひ}", "連体形 of {過|す}ぐ", "the other day"], ["{流|なが}るる{川|かわ}", "連体形 of {流|なが}る", "a flowing river"], ["{去|さ}る{三日|みっか}", "連体形 of {去|さ}る", "the 3rd, just past"], ["{来|きた}る{十日|とおか}", "連体形 of {来|きた}る", "the coming 10th"]])),
    "c2-irregular-verbs-bungo": table("カ変", tbl("The four irregular classes", ["Class", "未然", "連用", "終止", "連体", "已然", "命令"], [["カ変 {来|く}", "こ", "き", "く", "くる", "くれ", "こ, こよ"], ["サ変 す", "せ", "し", "す", "する", "すれ", "せよ"], ["ナ変 {死|し}ぬ", "{死|し}な", "{死|し}に", "{死|し}ぬ", "{死|し}ぬる", "{死|し}ぬれ", "{死|し}ね"], ["ラ変 あり", "あら", "あり", "あり", "ある", "あれ", "あれ"]], "ナ変 is only {死|し}ぬ and {往|い}ぬ; ラ変 is あり, をり, はべり, いまそかり.")),
    "c2-classical-adjectives": fix(
      table("ク活用", tbl("ク and シク adjectives", ["Base", "ク {高|たか}し", "シク {美|うつく}し"], [["連用", "{高|たか}く", "{美|うつく}しく"], ["終止", "{高|たか}し", "{美|うつく}し"], ["連体", "{高|たか}き", "{美|うつく}しき"], ["已然", "{高|たか}けれ", "{美|うつく}しけれ"], ["カリ forms", "{高|たか}から, {高|たか}かり", "{美|うつく}しから, {美|うつく}しかり"]], "The カリ forms carry auxiliaries: {久|ひさ}しからず, {若|わか}かりし.")),
      table("ウ音便", tbl("ウ音便 in greetings", ["Old form", "Became", "Today"], [["ありがたく", "ありがたう", "ありがとう"], ["はやく", "はやう", "おはよう"], ["{寒|さむ}く", "{寒|さむ}う", "お{寒|さむ}うございます"], ["うつくしく", "うつくしう", "read うつくしゅう"]])),
    ),
    "c2-classical-nari-tari": fix(
      table("ナリ活用", tbl("ナリ and タリ adjectival verbs", ["Base", "{静|しず}かなり", "{堂々|どうどう}たり"], [["未然", "{静|しず}かなら", "{堂々|どうどう}たら"], ["連用", "{静|しず}かなり, {静|しず}かに", "{堂々|どうどう}たり, {堂々|どうどう}と"], ["終止", "{静|しず}かなり", "{堂々|どうどう}たり"], ["連体", "{静|しず}かなる", "{堂々|どうどう}たる"], ["已然", "{静|しず}かなれ", "{堂々|どうどう}たれ"]], "Modern Japanese keeps the 連体形: {単|たん}なる, {確固|かっこ}たる.")),
      table("Which なり", tbl("Which なり is it?", ["After", "なり is", "Example"], [["the stem of a describing word", "an adjectival verb", "{静|しず}かなり"], ["a noun", "the copula: is", "{夢|ゆめ}なり"], ["a 終止形", "hearsay or sound: I hear", "{笛|ふえ}の{音|ね}すなり"], ["a 連体形", "assertion: it is that", "してみむとてするなり"]])),
    ),
    "c2-practice-bungo-foundations": table("Proverbs", tbl("The grammar inside the proverbs", ["Proverb", "Form"], [["{備|そな}えあれば{憂|うれ}いなし", "已然形 + ば: since"], ["{人|ひと}を{呪|のろ}わば{穴|あな}{二|ふた}つ", "未然形 + ば: if"], ["{聞|き}かぬは{一生|いっしょう}の{恥|はじ}", "ぬ: negative, 連体形"], ["{親|した}しき{仲|なか}にも{礼儀|れいぎ}あり", "シク 連体形"], ["{良薬|りょうやく}は{口|くち}に{苦|にが}し", "ク 終止形"], ["{虎穴|こけつ}に{入|い}らずんば", "ずんば: if not"]])),
    "c2-bungo-intro-unit-review": unitCheck(intro(2, "the foundations of classical grammar"), U2_CHECK,
      [tbl("Unit 2 at a glance", ["Topic", "Remember"], [["historical kana", "inner ハ row → わいうえお; ゐ ゑ を → い え お"], ["six bases", "未然 連用 終止 連体 已然 命令"], ["ば", "未然 + ば = if; 已然 + ば = since"], ["{係|かか}り{結|むす}び", "ぞ なむ や か → 連体; こそ → 已然"], ["verb classes", "test with ず"], ["adjectives", "ク, シク, and カリ forms"], ["なり, たり", "{静|しず}かなる, {堂々|どうどう}たる"]])]),
  },
);

// ---------------------------------------------------------------- Unit 3
const U3_CHECK: Exercise[] = [
  hear("{春|はる}は{来|き}にけり。", "Listen. What does the speaker feel?", ["Spring has come at last!", "Spring will not come.", "Spring came long ago, they say.", "Let spring come."], "ぬ + exclamatory けり: a realization."),
  hear("{君|きみ}{来|こ}ぬ{夜|よ}", "Listen. What does it mean?", ["a night when you do not come", "a night when you have come", "the night you will come", "a night you came long ago"], "こ is the 未然形, so ぬ is the negative."),
  hear("{京|きょう}に{住|す}みけり。", "Listen. How does the speaker know?", ["It is a story they were told.", "They lived there themselves.", "They plan to live there.", "They are living there now."], "けり: the past you were told."),
  dict("{夜|よ}も{明|あ}けぬ。", ["よもあけぬ。"], "{明|あ}けぬ: dawn has come (ぬ, completion)."),
  mc("Which auxiliary marks a past the speaker lived through?", ["き", "けり", "む", "べし"], "き is first-hand; けり is hearsay or a realization."),
  mc("{京|きょう}にて{見|み}し{人|ひと}: what is し?", ["The 連体形 of き", "The 連用形 of す", "A negative", "An adjective ending"], "き: き, し, しか."),
  mc("{散|ち}らぬ{花|はな}もなし. Which ぬ is this?", ["Negative: it follows the 未然形 {散|ち}ら.", "Completion: it follows the 連用形.", "A command.", "The verb {寝|ね}ぬ."], "Check the base before ぬ."),
  mc("{梅|うめ}の{花|はな}{咲|さ}けり: which auxiliary is り?", ["The state of being in bloom (like たり).", "The past you were told.", "A guess.", "A negative."], "り follows the e-base of 四段 verbs and せ of サ変."),
  mc("Which work opens with いづれの{御時|おおんとき}にか?", ["The Tale of Genji", "The Tales of Ise", "The Pillow Book", "The Tale of the Heike"], "It places the story vaguely in a past reign."),
  mc("{古|ふる}き{文|ふみ}を{火|ひ}に{捨|す}てつ. Why つ, not ぬ?", ["It is a deliberate act.", "It is a natural change.", "It is a negative.", "It is a story heard from others."], "つ for acts someone does; ぬ for changes that happen."),
  mc("A tale ends with とぞ. What does it signal?", ["So it is told.", "The end, happily.", "Let us begin.", "Is it true?"], "とぞ, とかや and となむ…とや close a tale as hearsay."),
  pairs("Match the double ending to what it means.", [["にけり", "had happened, I find"], ["てき", "had done, as I saw"], ["たりけり", "had been in that state, so it is told"], ["にき", "had happened, as I saw"]], "Completion first, then the past."),
  wo(["{花|はな}の{色|いろ}は", "うつりにけりな", "いたづらに"], "The color of the blossoms has faded, all in vain.", "Ono no Komachi: ぬ + けり + な."),
  tr("The blossoms have fallen.", "{花|はな}{散|ち}りぬ。", ["はなちりぬ。", "{花|はな}は{散|ち}りぬ。"], "{散|ち}り (連用形) + ぬ.", "Write it in classical Japanese."),
  fb("{文|ふみ}は{読|よ}み___ど、{返|かえ}り{事|ごと}はせず。", "しか", [], "しか: the 已然形 of き, before ど.", "Complete: I read the letter, but I did not reply."),
  Say("{今|いま}は{昔|むかし}、{竹取|たけとり}の{翁|おきな}といふものありけり。", "Long ago, as it is now told, there was an old bamboo cutter.", "The opening of the Tale of the Bamboo Cutter; read いうものありけり."),
  Say("{時|とき}は{来|き}たれり。", "The time has come.", "{来|き}たる + り: in a state of having come."),
  say("{春|はる}はあけぼの。", "The Pillow Book opens with a noun, not a verb.", "Say the opening of the Pillow Book in Japanese: \"In spring, the dawn.\""),
];
add(
  { "c2-aux-ki-unit-review": "show you can read the classical past and completion endings, き, けり, つ, ぬ, たり and り, in story openings and in the Tale of the Bamboo Cutter, by ear, aloud and in writing." },
  {
    "c2-aux-ki": table("き: the past", tbl("The forms of き", ["Base", "Form", "Example"], [["未然", "(せ)", "rare: せば…まし"], ["終止", "き", "{登|のぼ}りき"], ["連体", "し", "{見|み}し{人|ひと}"], ["已然", "しか", "{読|よ}みしかど"]], "き follows the 連用形; with カ変 and サ変: {来|こ}し, {来|き}し, せし, しか.")),
    "c2-aux-keri": fix(
      table("けり: the past", tbl("The forms of けり", ["Base", "Form", "Example"], [["終止", "けり", "{男|おとこ}ありけり"], ["連体", "ける", "{住|す}みける{僧|そう}"], ["已然", "けれ", "{送|おく}りけれど"]])),
      table("き or けり", tbl("き or けり?", ["Ending", "Meaning", "Example"], [["き", "I saw it myself", "{京|きょう}に{住|す}みき"], ["けり (story)", "so it is told", "{京|きょう}に{住|す}みけり"], ["けり (exclamation)", "so it was!", "{君|きみ}なりけり"]])),
    ),
    "c2-aux-tsu-nu": fix(
      table("つ and ぬ: it", tbl("The forms of つ and ぬ", ["Base", "つ", "ぬ"], [["未然", "て", "な"], ["連用", "て", "に"], ["終止", "つ", "ぬ"], ["連体", "つる", "ぬる"], ["已然", "つれ", "ぬれ"], ["命令", "てよ", "ね"]], "Both follow the 連用形.")),
      table("Which ぬ", tbl("Which ぬ is it?", ["Before ぬ", "ぬ is", "Example"], [["the 連用形", "completion: has happened", "{君|きみ}{来|き}ぬ"], ["the 未然形", "the negative ず, before a noun", "{君|きみ}{来|こ}ぬ{夜|よ}"]], "つ: a deliberate act; ぬ: a natural change; なむ, てむ, ぬべし: surely.")),
    ),
    "c2-aux-tari-ri": table("り and the", tbl("たり and り", ["Ending", "Follows", "Example"], [["たり", "the 連用形 of any verb", "{咲|さ}きたり, {開|あ}きたり"], ["り", "the e-base of 四段 verbs", "{咲|さ}けり, {住|す}める"], ["り", "せ, the 未然形 of サ変", "{旅|たび}せり"]], "Both mean a state that results: is in bloom, is open. り: サ変 未然, 四段 已然 (さみしい).")),
    "c2-practice-past-aux": table("A method", tbl("Double endings", ["Ending", "Made of", "Means"], [["にけり", "ぬ + けり", "had happened, I find"], ["てき", "つ + き", "had done, as I saw"], ["たりけり", "たり + けり", "had been so, it is told"], ["にき", "ぬ + き", "had happened, as I saw"], ["てけり", "つ + けり", "had done, it is told"]], "Completion comes first, the past second.")),
    "c2-mukashi-otoko": fix(
      table("Openings that", tbl("Famous openings", ["Opening", "Work"], [["{今|いま}は{昔|むかし}", "the Tale of the Bamboo Cutter, Tales of Times Now Past"], ["{昔|むかし}、{男|おとこ}ありけり", "the Tales of Ise"], ["いづれの{御時|おおんとき}にか", "the Tale of Genji"], ["をとこもすなる{日記|にっき}", "the Tosa Diary"], ["{春|はる}はあけぼの", "the Pillow Book"], ["{祇園精舎|ぎおんしょうじゃ}の{鐘|かね}の{声|こえ}", "the Tale of the Heike"]])),
      table("Closings", tbl("Closing formulas", ["Closing", "Means"], [["となむ{語|かた}り{伝|つた}へたるとや", "so it has been handed down, they say"], ["とぞ", "so it is told"], ["とかや", "so I hear"], ["めでたし、めでたし", "and they lived happily ever after"]])),
    ),
    "c2-taketori-1": table("The shining", tbl("Grammar in the opening", ["Phrase", "Form", "Means"], [["ありけり", "ラ変 + けり", "there was, it is told"], ["なむ…ありける", "なむ → 連体形", "there was, stressed"], ["{光|ひか}りたり", "たり", "was shining"], ["うつくしうて", "ウ音便", "lovely (read うつくしゅう)"], ["{来|き}ぬ", "カ変 + ぬ", "brought (her) home"]])),
    "c2-taketori-2": table("Comfort", tbl("Grammar in the second part", ["Phrase", "Form", "Means"], [["{重|かさ}なりぬ", "ぬ", "it happened again and again"], ["なりゆく", "なり + ゆく", "goes on becoming"], ["{満|み}ちたり", "たり", "was filled"], ["やみぬ", "ぬ", "stopped"], ["つけつ", "つ", "named her (a deliberate act)"]])),
    "c2-practice-narrative-bungo": table("A father's", tbl("Endings in three stories", ["Phrase", "Endings", "Means"], [["{道|みち}{知|し}れる{人|ひと}", "り, 連体形 る", "a person who knows the way"], ["{行|ゆ}きけり", "けり", "went, it is told"], ["{寝|ね}たるよし", "たり, 連体形", "pretending to be asleep"], ["{生|う}まれたりし", "たり + き", "who had been born"], ["{失|う}せにしかば", "ぬ + き + ば", "since she had died"]])),
    "c2-aux-ki-unit-review": unitCheck(intro(3, "the past and completion endings"), U3_CHECK,
      [tbl("Unit 3 at a glance", ["Ending", "Remember"], [["き", "first-hand past: き, し, しか"], ["けり", "told past, or a realization"], ["つ", "a deliberate act completed"], ["ぬ", "a natural change completed; after 未然形 it is the negative"], ["たり", "a resulting state, after 連用形"], ["り", "a resulting state, after 四段 e-base and サ変 せ"]])]),
  },
);

// ---------------------------------------------------------------- Unit 4
const U4_CHECK: Exercise[] = [
  hear("{今|いま}ごろ{都|みやこ}には{雨|あめ}{降|ふ}るらむ。", "Listen. When is the guess about?", ["Right now, somewhere else.", "Tomorrow.", "Last night.", "Long ago."], "らむ: a guess about the present, out of sight."),
  hear("{昨夜|よべ}は{雨|あめ}{降|ふ}りけむ。", "Listen. When is the guess about?", ["The past: it must have rained.", "The future: it will rain.", "Now: it is raining over there.", "It never rains."], "けむ: a guess about the past."),
  hear("{芝生|しばふ}に{入|はい}るべからず。", "Listen. Where would you see this?", ["On a sign by the grass.", "In a love poem.", "In a weather forecast.", "On a restaurant menu."], "べからず: a prohibition on public signs."),
  dict("{光陰|こういん}{矢|や}のごとし。", ["こういんやのごとし。"], "ごとし: like."),
  mc("{君|きみ}こそ{文|ふみ}を{書|か}かめ. What does む mean with a second-person subject?", ["Advice: you should.", "Will: I shall.", "A guess: probably.", "A command: write!"], "Read む from the subject: I = will, you = advice, they = probably."),
  mc("Which base comes before む?", ["{未然形|みぜんけい}", "{連用形|れんようけい}", "{終止形|しゅうしけい}", "{已然形|いぜんけい}"], "{行|ゆ}かむ, {降|ふ}らむ, {見|み}む."),
  mc("Which base comes before べし?", ["{終止形|しゅうしけい} (ラ変: 連体形)", "{未然形|みぜんけい}", "{連用形|れんようけい}", "{已然形|いぜんけい}"], "{降|ふ}るべし; ラ変: あるべし."),
  mc("{言論|げんろん}の{自由|じゆう}は{侵|おか}すべからざる{権利|けんり}だ. What does べからざる mean?", ["must not be violated", "should be violated", "was violated", "might be violated"], "べからざる: the 連体形 of べからず."),
  mc("{人|ひと}はよも{知|し}らじ. What does じ add?", ["Surely not: a negative guess.", "Past tense.", "A command.", "A wish."], "じ is the negative of む."),
  mc("Which is the negative of べし?", ["まじ", "じ", "ず", "まほし"], "まじ: will not, cannot, must not."),
  mc("{家|いえ}にありたき{木|き}: what does たし add?", ["a wish: would like to have", "a guess", "a negative", "a duty"], "たし: the medieval word for want; modern たい."),
  mc("{私|わたくし}ごときが… Why ごとき here?", ["To humble oneself: the likes of me.", "To compare with an arrow.", "To give an order.", "To mark the past."], "ごとき after a person belittles them; after yourself, it humbles."),
  pairs("Match the ending to its job.", [["む", "a guess about the future"], ["らむ", "a guess about now, out of sight"], ["けむ", "a guess about the past"], ["べし", "a strong, certain guess or duty"]], "Three guesses in time, and a stronger one."),
  wo(["{過|す}ぎたるは", "{猶|なお}", "{及|およ}ばざるが", "ごとし。"], "Going too far is as bad as not going far enough.", "ざる: the 連体形 of ず, before が."),
  tr("I will never speak of this again.", "{二度|にど}とこの{事|こと}をば{言|い}はじ。", ["にどとこのことをばいはじ。", "{二度|にど}とこの{事|こと}を{言|い}はじ。"], "じ with a first-person subject: I will not.", "Write it in classical Japanese."),
  fb("{戦|たたか}は___{勝|か}つ。", "ずして", [], "ずして: without.", "Complete: to win without fighting."),
  Say("{初心|しょしん}{忘|わす}るべからず。", "Never forget the spirit of the beginner.", "Zeami's maxim; べからず: must not."),
  Say("いざ、{月|つき}{見|み}む。", "Come, let us view the moon.", "む with いざ: let us."),
  say("ご{多忙|たぼう}とは{存|ぞん}じますが、ぜひご{出席|しゅっせき}いただきたく、ご{案内|あんない}{申|もう}し{上|あ}げます。", "たく: the classical たし in a modern letter.", "Say it in Japanese, in a formal invitation: \"I know you are busy, but we would be honored if you could attend.\""),
];
U4_CHECK.splice(6, 1);
add(
  { "c2-aux-mu-unit-review": "show you can read classical guesses, duties, wishes and negatives: む, べし, らむ, けむ, ず, じ, まじ, まほし, たし and ごとし, and the forms they left in modern Japanese, by ear, aloud and in writing." },
  {
    "c2-aux-mu": fix(
      table("Reading the meaning", tbl("What む means depends on the subject", ["Subject", "む means", "Example"], [["I, we", "will, shall", "{我|われ}も{行|ゆ}かむ"], ["いざ + we", "let us", "いざ、{月|つき}{見|み}む"], ["you", "should, it would be best", "{君|きみ}こそ{文|ふみ}を{書|か}かめ"], ["he, she, it", "probably", "{明日|あす}は{雨|あめ}{降|ふ}らむ"], ["before a noun", "if, whatever (softening)", "{見|み}む{人|ひと}"]], "む follows the 未然形; its 已然形 is め.")),
      table("From む", tbl("む in modern Japanese", ["Modern form", "From", "Example"], [["〜う, 〜よう", "む → ん → う", "{書|か}こう ← {書|か}かむ"], ["〜んとする", "about to, trying to", "{沈|しず}まんとしている"], ["〜んがため", "in order to", "{勝|か}たんがために"], ["〜んばかり", "as if about to", "{泣|な}き{出|だ}さんばかり"], ["あらん{限|かぎ}り", "every bit there is", "あらん{限|かぎ}りの{声|こえ}"]])),
    ),
    "c2-aux-beshi-1": table("Duty, command", tbl("The meanings of べし", ["Meaning", "Example"], [["surely (conjecture)", "{必|かなら}ず{勝|か}つべし"], ["I am resolved to (intention)", "{明日|あす}{都|みやこ}を{出|い}づべし"], ["can (possibility)", "{渡|わた}るべからず: cannot cross"], ["ought to (duty)", "{孝|こう}を{尽|つ}くすべし"], ["is to (command)", "{門|もん}は{夜|よ}{閉|と}づべし"], ["is best (suitability)", "{夏|なつ}をむねとすべし"]], "べし follows the 終止形 (ラ変: the 連体形, あるべし).")),
    "c2-aux-beshi-2": fix(
      table("The conjugation of べし", tbl("The forms of べし", ["Base", "Form", "Example"], [["未然", "べから", "べからず"], ["連用", "べく, べかり", "{上|のぼ}るべく; あるべかりけり"], ["終止", "べし", "{降|ふ}るべし"], ["連体", "べき, べかる", "{行|ゆ}くべき{道|みち}"], ["已然", "べけれ", "{参|まい}るべけれど"]])),
      table("べからず", tbl("べし in modern Japanese", ["Form", "Means", "Example"], [["〜べきだ", "should", "{話|はな}すべきだった"], ["〜べく", "in order to", "{医師|いし}になるべく"], ["〜べくして", "as it was bound to", "{起|お}こるべくして{起|お}こった"], ["〜べくもない", "there is no way", "{知|し}るべくもない"], ["〜べからず", "do not (signs)", "{入|はい}るべからず"], ["〜べからざる", "that must not", "{欠|か}くべからざるもの"]], "サ変: すべき, also するべき.")),
    ),
    "c2-aux-ramu-kemu": table("Three guesses", tbl("Three guesses in time", ["Ending", "Guess about", "Follows", "Example"], [["む", "the future", "未然形", "{雨|あめ}{降|ふ}らむ"], ["らむ", "now, out of sight; why now?", "終止形", "{雨|あめ}{降|ふ}るらむ"], ["けむ", "the past; why then?", "連用形", "{雨|あめ}{降|ふ}りけむ"]], "らむ and けむ before a noun can also mean so they say.")),
    "c2-aux-zu": fix(
      table("Two rows", tbl("The two rows of ず", ["Base", "ず row", "ざり row"], [["未然", "(ず)", "ざら"], ["連用", "ず", "ざり"], ["終止", "ず", "-"], ["連体", "ぬ", "ざる"], ["已然", "ね", "ざれ"], ["命令", "-", "ざれ"]], "The ざり row carries other endings: ざりけり, ざらむ, ざるべし.")),
      table("The ぬ and ね", tbl("Negative ぬ, ね or completion ぬ, ね?", ["Form", "Before it", "Means", "Example"], [["ぬ + noun", "未然形", "not", "{咲|さ}かぬ{里|さと}"], ["ぬ。", "連用形", "has happened", "{咲|さ}きぬ"], ["ね + ど, ども, ば", "未然形", "not", "{行|ゆ}かねど"], ["ね。", "連用形", "do it! (command)", "{行|ゆ}きね"]])),
    ),
    "c2-practice-conjecture": table("Sort by the base", tbl("Sort by the base first", ["Base before the ending", "Endings"], [["未然形", "む, じ, ず, まほし"], ["連用形", "けむ, き, けり, つ, ぬ, たり, たし"], ["終止形", "らむ, べし, まじ, めり"]], "{書|か}かむ, {書|か}きけむ, {書|か}くらむ, {書|か}くべし.")),
    "c2-aux-ji-maji": fix(
      table("まじ: the", tbl("じ and まじ", ["Ending", "Negative of", "Follows", "Example"], [["じ", "む", "未然形", "{言|い}はじ: I won't say"], ["まじ", "べし", "終止形", "{語|かた}るまじ: I shall not tell"]], "まじ: まじから, まじく, まじ, まじき, まじけれ.")),
      table("Modern まい", tbl("まじ and じ in modern Japanese", ["Form", "Means", "Example"], [["〜まい", "will not; probably not", "{二度|にど}と{行|い}くまい"], ["〜ようが〜まいが", "whether or not", "しようがしまいが"], ["〜ではあるまいか", "might it not be", "あるのではあるまいか"], ["あるまじき", "unthinkable for", "{教師|きょうし}にあるまじき{行為|こうい}"]])),
    ),
    "c2-aux-mahoshi-tashi": table("たし: the", tbl("Two words for want", ["Word", "Period", "Follows", "Example"], [["まほし", "Heian", "未然形", "{見|み}まほし; あらまほしき"], ["たし", "medieval on", "連用形", "{帰|かえ}りたし; ありたき"]], "Modern formal: いただきたく, されたし, いたしたく.")),
    "c2-aux-gotoshi": fix(
      table("ごとし: 'like", tbl("The forms of ごとし", ["Form", "Use", "Example"], [["ごとし", "ends the sentence", "{矢|や}のごとし"], ["ごとく", "like (adverb)", "{烈火|れっか}のごとく{怒|おこ}った"], ["ごとき", "like (before a noun)", "{夢|ゆめ}のごとき{日々|ひび}"]], "After a noun, add の; after a verb, add が: {及|およ}ばざるがごとし.")),
      table("ごとき: 'the", tbl("ごとき and the kanji {如|ごと}", ["Use", "Example", "Means"], [["after yourself", "{私|わたくし}ごとき", "humble: the likes of me"], ["after someone else", "お{前|まえ}ごとき", "belittling"], ["{如|し}かず", "{百聞|ひゃくぶん}は{一見|いっけん}に{如|し}かず", "is not equal to"]])),
    ),
    "c2-practice-aux-review": table("Kanbun negatives", tbl("Negatives from kanbun", ["Kanji", "Read", "Means", "Example"], [["{不|ず}", "ず", "not", "{改|あらた}めざる"], ["{非|あら}ず", "あらず", "is not", "{本意|ほんい}に{非|あら}ず"], ["{勿|な}かれ", "なかれ", "do not", "{施|ほどこ}すこと{勿|な}かれ"], ["なかれ", "なかれ", "do not (kana)", "{死|し}にたまふことなかれ"]], "Proverbs keep ず and ぬ: {近寄|ちかよ}らず, {知|し}らぬが{仏|ほとけ}.")),
    "c2-aux-mu-unit-review": unitCheck(intro(4, "guesses, duties, wishes and negatives"), U4_CHECK,
      [tbl("Unit 4 at a glance", ["Ending", "Remember"], [["む", "will, let us, should, probably (未然形)"], ["べし", "a stronger む: surely, ought, is to (終止形)"], ["らむ, けむ", "guesses about now and the past"], ["ず", "two rows: ず and ざり"], ["じ, まじ", "the negatives of む and べし"], ["まほし, たし", "want: Heian and medieval"], ["ごとし", "like; ごとき the likes of"]])]),
  },
);

// ---------------------------------------------------------------- Unit 5
const U5_CHECK: Exercise[] = [
  hear("{涙|なみだ}ぞ{落|お}つる。", "Listen. What is stressed?", ["It is tears that fall.", "Tears will not fall.", "Do tears fall?", "If only tears would fall."], "ぞ closes with the 連体形 {落|お}つる."),
  hear("{誰|たれ}か{知|し}らむ。", "Listen. What does the speaker mean?", ["No one knows.", "Someone knows.", "Who knows? Let's ask.", "I know."], "A rhetorical question ({反語|はんご}) expects the answer no."),
  hear("な{泣|な}きそ。", "Listen. What is the speaker asking?", ["Please don't cry.", "Please cry.", "Why are you crying?", "I won't cry."], "な…そ: a gentle prohibition."),
  dict("{一目|ひとめ}だに{見|み}ばや。", ["ひとめだにみばや。"], "だに: even; ばや: I wish I could."),
  mc("Which kakari particle closes with the 已然形?", ["こそ", "ぞ", "なむ", "や"], "ぞ, なむ, や, か → 連体形; こそ → 已然形."),
  mc("{身|み}こそ{賤|いや}しけれ、{心|こころ}は{清|きよ}し. What does こそ…已然形 + comma mean?", ["Although... (a contrast)", "Because...", "If...", "Whenever..."], "When the sentence goes on, こそ…已然形 means although."),
  mc("{雀|すずめ}の{子|こ}を{犬君|いぬき}が{逃|に}がしつる. What does が mark here?", ["The subject of the clause.", "Possession.", "An object.", "A question."], "In classical Japanese, の and が both mark subjects inside clauses."),
  mc("{女|おんな}の、いと{若|わか}きが{泣|な}きゐたり. What is this の?", ["Appositive: a woman, a very young one", "Possessive: the woman's", "A question", "A command"], "Appositive の: a noun, then a description of it."),
  mc("{舟|ふね}にて{都|みやこ}へ{上|のぼ}る. What does にて mark?", ["The means: by boat.", "The place of origin.", "The time.", "The reason only."], "にて: by, at, because of."),
  mc("{都|みやこ}の{桜|さくら}を{見|み}ばや. Whose wish is it?", ["The speaker's own.", "A wish about someone else.", "A command.", "A guess."], "ばや (after 未然形): I want to. なむ (after 未然形): I wish they would."),
  mc("{雨|あめ}さへ{降|ふ}り{出|い}でぬ. What does さへ add?", ["on top of it all, even", "only", "about", "not even"], "Classical さへ adds one more thing; modern さえ means even."),
  pairs("Match the particle to its meaning.", [["だに", "even (the least)"], ["のみ", "only"], ["ばかり", "about, as much as"], ["もがな", "if only I had"]], "Particles of degree and wishes."),
  wo(["{山|やま}より", "{出|い}づる", "{月|つき}ぞ", "{美|うつく}しき。"], "It is the moon rising from the mountains that is beautiful.", "ぞ → 連体形 {美|うつく}しき."),
  tr("It is winter that is truly lonely.", "{冬|ふゆ}こそ{寂|さび}しけれ。", ["ふゆこそさびしけれ。"], "こそ + 已然形 {寂|さび}しけれ.", "Write it in classical Japanese."),
  fb("{人|ひと}やある、と{呼|よ}べ___{答|こた}へず。", "ど", ["ども"], "已然形 + ど: but.", "Complete: I called, 'Is anyone there?', but no one answered."),
  Say("あはれなるかな。", "How moving it is!", "かな: an exclamation."),
  Say("{今|いま}こそ{決断|けつだん}の{時|とき}だ。", "Now is the time to decide.", "こそ in modern Japanese: now, of all times."),
  say("{誰|たれ}か{故郷|ふるさと}を{思|おも}はざる。", "A rhetorical question: everyone does.", "Say it in classical Japanese: \"Who does not think of home?\""),
];
add(
  { "c2-classical-case-particles-unit-review": "show you can read classical particles: subject の and が, より and にて, kakarimusubi, rhetorical questions, wishes, prohibitions, exclamations, ば, ど and に, and だに, さへ, のみ and ばかり, by ear, aloud and in writing." },
  {
    "c2-classical-case-particles": table("より and にて", tbl("Classical case particles", ["Particle", "Means", "Example"], [["の, が", "subject in a clause", "{月|つき}の{出|い}でたらむ{夜|よ}"], ["の (appositive)", "a …, one that …", "{女|おんな}の、いと{若|わか}きが"], ["より", "from; by way of; as soon as", "{徒歩|かち}より: on foot"], ["にて", "at; by means of; because of", "{舟|ふね}にて, {病|やまい}にて"]])),
    "c2-kakarimusubi-1": table("What kakarimusubi", tbl("Kakarimusubi", ["Particle", "Job", "Closing form", "Example"], [["ぞ", "emphasis", "連体形", "{花|はな}ぞ{咲|さ}きける"], ["なむ", "emphasis (softer)", "連体形", "{花|はな}なむ{咲|さ}きける"], ["や", "question or doubt", "連体形", "{花|はな}や{咲|さ}きける"], ["か", "question or doubt", "連体形", "{花|はな}か{咲|さ}きける"], ["こそ", "strong emphasis", "已然形", "{冬|ふゆ}こそ{寂|さび}しけれ"]])),
    "c2-kakarimusubi-2": table("When the closing is lost", tbl("When kakarimusubi bends", ["Case", "What happens", "Example"], [["こそ…已然形、", "the sentence goes on: although", "{身|み}こそ{賤|いや}しけれ、{心|こころ}は{清|きよ}し"], ["closing left out", "supply ある, いふ, {聞|き}く", "{御導|おんみちび}きにや (あらむ)"], ["modern こそ", "precisely, of all", "{思|おも}えばこそ, {今|いま}こそ"]])),
    "c2-hango": table("やは, かは", tbl("Signals of a rhetorical question", ["Signal", "Example", "Means"], [["{誰|たれ}か…む", "{誰|たれ}か{知|し}らむ", "no one knows"], ["いかでか…む", "いかでか{忘|わす}れむ", "I never will"], ["やは, かは", "{人|ひと}やは{知|し}る", "of course not"], ["…ずや", "{亦|また}{楽|たの}しからずや", "isn't it a joy!"], ["{豈|あに}…んや", "{豈|あに}{図|はか}らんや", "who could have imagined"]], "Modern: 〜ものか, 〜ようか, {何|なに}をか{言|い}わんや.")),
    "c2-practice-kakarimusubi": table("Choosing the closing", tbl("Choosing the closing form", ["Sentence", "Particle", "Closing"], [["{月|つき}ぞ{西|にし}に{傾|かたぶ}きぬる", "ぞ", "ぬる (連体形 of ぬ)"], ["{春|はる}こそ{過|す}ぐれ", "こそ", "{過|す}ぐれ (已然形)"], ["いかなる{人|ひと}か{住|す}みける", "か", "ける (連体形 of けり)"], ["{君|きみ}や{来|こ}し", "や", "し (連体形 of き)"]])),
    "c2-classical-final-particles": fix(
      table("Three wishes", tbl("Three wishes", ["Particle", "Follows", "Whose wish", "Example"], [["ばや", "未然形", "my own: I want to", "{見|み}ばや"], ["なむ", "未然形", "about others: I wish they would", "{咲|さ}かなむ"], ["もがな", "a noun, etc.", "if only there were", "{友|とも}もがな"]], "{咲|さ}きなむ (連用形 + なむ) is ぬ + む: will surely bloom.")),
      table("Prohibition", tbl("Saying don't", ["Form", "Tone", "Example"], [["…な", "blunt", "{語|かた}るな"], ["な…そ", "gentle", "な{泣|な}きそ"], ["な…たまひそ", "polite", "{月|つき}な{見|み}たまひそ"]])),
    ),
    "c2-classical-conjunctive-particles": table("ど, ども", tbl("Classical linking particles", ["Particle", "Follows", "Means", "Example"], [["ば", "未然形", "if", "{雨|あめ}{降|ふ}らば"], ["ば", "已然形", "since; when; whenever", "{雨|あめ}{降|ふ}れば"], ["ど, ども", "已然形", "but, although", "{呼|よ}べど{答|こた}へず"], ["を, に", "連体形", "and; when; but (by context)", "{見|み}るに"]])),
    "c2-classical-adverbial-particles": table("のみ, ばかり", tbl("Classical adverbial particles", ["Particle", "Means", "Example"], [["だに", "even (the least)", "{光|ひかり}だになし"], ["すら", "even", "{聖|ひじり}などすら"], ["さへ", "on top of it, even", "{雨|あめ}さへ{降|ふ}り{出|い}でぬ"], ["のみ", "only", "{会員|かいいん}のみ"], ["ばかり", "about; only", "{三寸|さんずん}ばかり"], ["など", "and the like", "{雪|ゆき}など{降|ふ}りたる"]], "Modern: {微動|びどう}だにしない, ですら, さえ, のみならず.")),
    "c2-practice-particles": table("Writing with", tbl("Particles in a few lines", ["Line", "Particle", "Job"], [["{君|きみ}{来|こ}ば", "ば after 未然形", "if"], ["{待|ま}てど", "ど", "but"], ["{使|つか}ひだに{来|こ}ず", "だに", "not even"], ["{月|つき}ぞ{美|うつく}しき", "ぞ", "emphasis, 連体形"], ["{宿|やど}らばや", "ばや", "I would like to"]])),
    "c2-classical-case-particles-unit-review": unitCheck(intro(5, "classical particles"), U5_CHECK,
      [tbl("Unit 5 at a glance", ["Topic", "Remember"], [["の, が", "subjects inside clauses"], ["より, にて", "from, by; at, by means of"], ["kakarimusubi", "ぞ なむ や か → 連体形; こそ → 已然形"], ["{反語|はんご}", "a question that means no"], ["wishes", "ばや mine; なむ yours; もがな if only"], ["don't", "な, な…そ"], ["ば", "未然 if; 已然 since"], ["だに, さへ", "even; on top of it"]])]),
  },
);

// ---------------------------------------------------------------- Unit 6
const U6_CHECK: Exercise[] = [
  hear("{鬼|おに}の{居|い}ぬ{間|ま}に{洗濯|せんたく}。", "Listen. What does the proverb mean?", ["When the boss is away, people relax.", "Do your laundry before the demon comes.", "Demons never do laundry.", "Work hard while the boss is watching."], "{居|い}ぬ: the classical negative ぬ before a noun."),
  hear("{関係者|かんけいしゃ}{以外|いがい}{立|た}ち{入|い}るべからず。", "Listen. Where would you see this?", ["On a door for staff only.", "On a wedding card.", "In a recipe.", "On a birthday cake."], "べからず: a prohibition on signs."),
  hear("{継続|けいぞく}は{力|ちから}なり。", "Listen. What does it mean?", ["Persistence pays off.", "Power continues.", "Strength is everything.", "Stop and rest."], "なり: the classical copula."),
  dict("{無断|むだん}{転載|てんさい}を{禁|きん}ず。", ["むだんてんさいをきんず。"], "{禁|きん}ず: the written サ変 verb, prohibited."),
  mc("{急|いそ}がば{回|まわ}れ: what kind of ば?", ["未然形 + ば: if", "已然形 + ば: since", "a question", "a command"], "{急|いそ}が is the 未然形."),
  mc("{住|す}めば{都|みやこ}: what kind of ば?", ["已然形 + ば: when, whenever", "未然形 + ば: if", "a negative", "a wish"], "{住|す}め is the 已然形."),
  mc("{好|す}きこそものの{上手|じょうず}なれ: why なれ?", ["こそ requires the 已然形.", "It is a command.", "It is a negative.", "It is a question."], "Kakarimusubi in a proverb."),
  mc("{名|な}もなき{花|はな}: what is なき?", ["The 連体形 of the classical adjective なし.", "A past tense.", "A command.", "A verb meaning cry."], "なき + noun: without."),
  mc("{侵|おか}スヘカラス in the Meiji Constitution reads as...", ["{侵|おか}すべからず", "{侵|おか}すへからす", "{侵|おか}すべきだ", "{侵|おか}さない"], "Official texts were written in katakana without dakuten."),
  mc("{明日|みょうにち}{出立|しゅったつ}{致|いた}し{候|そうろう}. What style is this?", ["Sōrōbun, the old letter style", "Modern casual speech", "A newspaper headline", "A haiku"], "{候|そうろう}: the polite verb of old letters."),
  mc("ニッカウヰスキー: how is ヰ read?", ["イ", "ウィ", "ヰ is silent", "エ"], "ヰ is the old letter for い."),
  pairs("Match the modern phrase to its classical form.", [["{過|す}ぎ{去|さ}りし{日々|ひび}", "き (し): the past"], ["{見|み}えざる{手|て}", "ざる: not"], ["{教師|きょうし}たる{者|もの}", "たる: one who is"], ["{母|はは}なる{大地|だいち}", "なる: which is"]], "Classical forms before nouns in modern prose."),
  wo(["{為|な}せば", "{成|な}る、", "{為|な}さねば", "{成|な}らぬ"], "If you try, it can be done; if you don't, it can't.", "{為|な}せ + ば (已然形), {為|な}さ + ね + ば (negative ね)."),
  tr("Gratitude to Mother Earth.", "{母|はは}なる{大地|だいち}に{感謝|かんしゃ}を。", ["ははなるだいちにかんしゃを。"], "なる: which is (classical copula).", "Write it in Japanese."),
  fb("{入室|にゅうしつ}の{際|さい}はノックを___。", "{要|よう}す", ["ようす"], "{要|よう}す: the written サ変 verb, is required.", "Complete the sign: knock before entering."),
  Say("{少年|しょうねん}よ、{大志|たいし}を{抱|いだ}け。", "Boys, be ambitious.", "{抱|いだ}け: a classical-style command."),
  Say("{今|いま}こそ{別|わか}れめ、いざさらば。", "Now, indeed, let us part. Farewell!", "こそ + め: the 已然形 of む."),
  say("{君|きみ}が{代|よ}は{千代|ちよ}に{八千代|やちよ}に", "The anthem opens with a Heian poem.", "Say the first line of the national anthem in Japanese."),
];
add(
  { "c2-bungo-proverbs-unit-review": "show you can spot classical Japanese in modern life: proverbs, signs, prose, songs, old laws, sōrōbun letters, titles and brand names, by ear, aloud and in writing." },
  {
    "c2-bungo-proverbs": table("Two kinds of ば", tbl("The grammar in everyday proverbs", ["Proverb", "Classical form"], [["{知|し}らぬが{仏|ほとけ}", "ぬ: not (連体形 of ず)"], ["{急|いそ}がば{回|まわ}れ", "未然形 + ば: if"], ["{住|す}めば{都|みやこ}", "已然形 + ば: when"], ["{良薬|りょうやく}は{口|くち}に{苦|にが}し", "ク adjective 終止形"], ["{習|なら}うより{慣|な}れよ", "命令形 よ"], ["{好|す}きこそものの{上手|じょうず}なれ", "こそ → 已然形"]])),
    "c2-bungo-signs": table("From べからず", tbl("The ladder of prohibition", ["Sign", "Register"], [["{入|はい}るべからず", "classical, stern"], ["{撮影|さつえい}を{禁|きん}ず", "written official"], ["{立入禁止|たちいりきんし}", "kanji compound"], ["{近寄|ちかよ}るな", "blunt command"], ["{触|ふ}れないでください", "polite request"], ["ご{遠慮|えんりょ}ください", "softest"]], "Also on signs: {要|よう}す (is required), されたし (please do).")),
    "c2-bungo-modern-writing": table("たる, なる", tbl("Classical forms in modern prose", ["Form", "Means", "Example"], [["〜し, 〜せし", "past, before a noun", "{在|あ}りし{日|ひ}"], ["〜なき", "without", "{名|な}もなき{花|はな}"], ["〜ざる", "not", "{知|し}られざる{歴史|れきし}"], ["〜ぬ", "not", "{並々|なみなみ}ならぬ{努力|どりょく}"], ["〜たる", "one who is", "{教師|きょうし}たる{者|もの}"], ["〜なる", "which is", "{母|はは}なる{大地|だいち}"], ["〜なり", "is", "{時|とき}は{金|かね}なり"]])),
    "c2-bungo-songs": table("ふるさと", tbl("Classical lines that people mishear", ["Line", "Means", "Often misheard as"], [["{兎|うさぎ}{追|お}いし", "where I chased rabbits (し = past)", "rabbits are tasty (おいしい)"], ["{今|いま}こそ{別|わか}れめ", "let us part now (め = む)", "parting is a turning point"], ["{恙|つつが}なしや", "are they well?", "-"], ["{苔|こけ}のむすまで", "until moss grows", "-"]])),
    "c2-practice-living-bungo": table("Mottos", tbl("Classical forms on plaques and mottos", ["Motto", "Form"], [["{和|わ}をもって{貴|とうと}しとなす", "ク adjective {貴|とうと}し"], ["{誠|まこと}をもって{人|ひと}に{接|せっ}すべし", "べし: should"], ["{安全|あんぜん}は{全|すべ}てに{優先|ゆうせん}す", "サ変 終止形 す"], ["{漱石|そうせき}ここに{生|う}まる", "下二段 終止形 {生|う}まる"], ["{少年|しょうねん}よ、{大志|たいし}を{抱|いだ}け", "命令形"]])),
    "c2-bungo-law-history": table("How official Meiji", tbl("Reading Meiji official Japanese", ["On the page", "Today", "Means"], [["{之|これ}ヲ", "これを", "it (object)"], ["ニ{於|おい}テ", "において", "in, within"], ["ニ{依|よ}リ", "により", "according to"], ["{及|およ}ビ", "および", "and"], ["ヲ{有|ゆう}ス", "を{有|ゆう}する", "has"], ["{侵|おか}スヘカラス", "{侵|おか}すべからず", "shall not be violated"]], "Katakana for the endings, and no dakuten.")),
    "c2-bungo-letters": table("Kanji in kanbun", tbl("Sōrōbun phrases", ["Written", "Read", "Means"], [["{候|そうろう}", "そうろう", "is, do (polite)"], ["{被下候|くだされそうろう}", "くだされそうろう", "you kindly"], ["{可被下候|くださるべくそうろう}", "くださるべくそうろう", "please"], ["{可申候|もうすべくそうろう}", "もうすべくそうろう", "I shall say"], ["{奉願上候|ねがいあげたてまつりそうろう}", "ねがいあげたてまつりそうろう", "I humbly ask"]], "The kanji follow Chinese order; read them in Japanese order.")),
    "c2-bungo-names-titles": table("Brand names", tbl("Old spellings in brand names", ["Brand", "Old letter", "Said"], [["ヱビス", "ヱ", "えびす"], ["ニッカウヰスキー", "ヰ", "ウイスキー"], ["キユーピー", "full-size ユ", "キューピー"], ["キヤノン", "full-size ヤ", "キャノン"], ["{富士|ふじ}フイルム", "full-size イ", "フィルム"]])),
    "c2-practice-bungo-modern": table("Fossils", tbl("Classical fossils in idioms", ["Idiom", "Means", "Classical form"], [["{至|いた}れり{尽|つ}くせり", "perfect in every way", "り: a resulting state"], ["{生|い}きとし{生|い}けるもの", "all living things", "り, 連体形 る"], ["{言|い}わずもがな", "it goes without saying", "もがな: better not"], ["{推|お}して{知|し}るべし", "you can imagine", "べし"], ["あらぬ{疑|うたが}い", "groundless suspicion", "ぬ: not"], ["しかるべき", "proper", "べき"]])),
    "c2-bungo-proverbs-unit-review": unitCheck(intro(6, "classical Japanese in modern life"), U6_CHECK,
      [tbl("Unit 6 at a glance", ["Where", "Look for"], [["proverbs", "ぬ, ず, two kinds of ば, こそ"], ["signs", "べからず, {禁|きん}ず, {要|よう}す, されたし"], ["prose", "し, なき, ざる, たる, なる, なり"], ["songs", "し (past), め (む)"], ["old laws", "katakana endings, no dakuten"], ["letters", "{候|そうろう}, kanji in Chinese order"], ["brands", "ヱ, ヰ, full-size small kana"]])]),
  },
);

// ---------------------------------------------------------------- Unit 7
const U7_CHECK: Exercise[] = [
  hear("{夏|なつ}は{夜|よる}。{月|つき}のころはさらなり。", "Listen. What is Sei Shōnagon saying?", ["In summer, the night; with the moon, it goes without saying.", "Summer nights are too hot.", "There is no moon in summer.", "Summer is the worst season."], "さらなり: it goes without saying."),
  hear("{夏草|なつくさ}や{兵|つわもの}どもが{夢|ゆめ}の{跡|あと}", "Listen. Where is Bashō?", ["At an old battlefield, now grass.", "At a summer festival.", "On a boat at sea.", "In a garden in spring."], "Hiraizumi: the warriors' dreams are now summer grass."),
  hear("あやまちすな。{心|こころ}して{降|お}りよ。", "Listen. What is the master saying?", ["Don't slip. Come down carefully.", "Climb higher.", "You made a mistake.", "Cut the branch."], "な…: don't; {降|お}りよ: a command."),
  dict("{冬|ふゆ}はつとめて。", ["ふゆはつとめて。"], "つとめて: early morning."),
  mc("In classical Japanese, ありがたし means...", ["rare, hard to find", "grateful", "heavy", "sad"], "The modern thank you grew from rare and precious."),
  mc("Classical うつくし means...", ["endearing, sweet", "beautiful scenery", "clean", "sad"], "うつくしきもの: endearing things, like a child's face."),
  mc("Classical おどろく means...", ["to wake up; to be startled into noticing", "to be surprised by news", "to run away", "to shout"], "{夜|よ}{更|ふ}けておどろきたれば: when I woke late at night."),
  mc("Classical やがて means...", ["at once; just like that", "before long", "never", "slowly"], "Modern やがて drifted to before long."),
  mc("Which work begins ゆく{河|かわ}の{流|なが}れは{絶|た}えずして?", ["An Account of My Hut (Hōjōki)", "The Pillow Book", "Essays in Idleness", "The Tale of Genji"], "Kamo no Chōmei on impermanence."),
  mc("Which work begins {月日|つきひ}は{百代|はくたい}の{過客|かかく}にして?", ["The Narrow Road to the Deep North", "The Tale of the Heike", "The Tosa Diary", "An Account of My Hut"], "Bashō's travel journal."),
  mc("In the Tale of Genji, characters are named mostly by...", ["rank and honorific verbs", "their full names", "numbers", "nicknames from the narrator"], "たまふ, さぶらふ and rank words do the work of names."),
  pairs("Match the classical word to its meaning.", [["あはれ", "deeply moving"], ["をかし", "delightful, charming"], ["ながむ", "gaze, lost in thought"], ["ののしる", "make a great commotion"]], "False friends of modern あわれ, おかしい, {眺|なが}める, ののしる."),
  wo(["おごれる{人|ひと}も", "{久|ひさ}しからず、", "ただ{春|はる}の{夜|よ}の", "{夢|ゆめ}のごとし。"], "The proud do not endure; they are like a dream on a spring night.", "The Tale of the Heike."),
  tr("In spring, the dawn.", "{春|はる}はあけぼの。", ["はるはあけぼの。"], "The Pillow Book opens with a noun.", "Write the opening of the Pillow Book in Japanese."),
  fb("{世|よ}はさだめなきこそいみじ___。", "けれ", [], "こそ → 已然形 いみじけれ.", "Complete Kenkō's line: it is the world's uncertainty that is wonderful."),
  Say("つれづれなるままに、{日|ひ}ぐらし{硯|すずり}にむかひて", "With nothing to do, sitting at my inkstone all day long,", "The opening of Essays in Idleness; read むかいて."),
  Say("{祇園精舎|ぎおんしょうじゃ}の{鐘|かね}の{声|こえ}", "The voice of the bell of Gion Shōja", "The first words of the Tale of the Heike."),
  say("いづれの{御時|おおんとき}にか", "The Tale of Genji opens with a question.", "Say the first words of the Tale of Genji in Japanese: \"In whose reign was it?\""),
];
add(
  { "c2-classical-vocab-false-friends-unit-review": "show you can read the great classics: false friends, the Pillow Book, Essays in Idleness, An Account of My Hut, the Tale of the Heike, the Tale of Genji and the Narrow Road to the Deep North, by ear, aloud and in writing." },
  {
    "c2-classical-vocab-false-friends": table("Adjectives that changed", tbl("Classical false friends", ["Word", "Classical", "Modern"], [["あはれ", "deeply moving", "pitiful"], ["をかし", "delightful, charming", "funny, strange"], ["ありがたし", "rare", "grateful"], ["うつくし", "endearing, sweet", "beautiful"], ["はづかし", "impressively refined", "embarrassed"], ["おどろく", "wake up; notice", "be surprised"], ["ながむ", "gaze, lost in thought", "look at"], ["ののしる", "make a commotion", "curse at"], ["やがて", "at once", "before long"]])),
    "c2-makura-no-soshi-1": table("Winter", tbl("The four seasons in the Pillow Book", ["Season", "Best time", "Key words"], [["{春|はる}", "あけぼの, dawn", "やうやう, {紫|むらさき}だちたる{雲|くも}"], ["{夏|なつ}", "{夜|よる}, night", "さらなり, {蛍|ほたる}, をかし"], ["{秋|あき}", "{夕暮|ゆうぐ}れ, evening", "{烏|からす}, {雁|かり}, あはれなり"], ["{冬|ふゆ}", "つとめて, early morning", "{雪|ゆき}, {霜|しも}, つきづきし"]])),
    "c2-makura-no-soshi-2": table("Rare things", tbl("Sei Shōnagon's lists", ["Heading", "Means", "One example"], [["うつくしきもの", "endearing things", "a child's face drawn on a melon"], ["ありがたきもの", "rare things", "a son-in-law praised by his father-in-law"], ["すさまじきもの", "dispiriting things", "a dog barking in the daytime"]])),
    "c2-tsurezuregusa": table("Sections 137", tbl("Kenkō's lessons", ["Section", "Lesson"], [["opening", "writing down idle thoughts"], ["52, the priest of Ninnaji", "even small things need a guide"], ["92, the archer", "don't count on the second arrow"], ["137", "beauty in what is incomplete"], ["7", "uncertainty makes life precious"]])),
    "c2-hojoki": table("People like foam", tbl("Images of impermanence in the Hōjōki", ["Image", "Stands for"], [["ゆく{河|かわ}", "the world, always flowing"], ["うたかた", "people, born and gone"], ["{都|みやこ}の{家|いえ}", "houses that burn and are rebuilt"], ["{方丈|ほうじょう}の{庵|いおり}", "a life with nothing to lose"]])),
    "c2-practice-classical-essays": table("Three voices", tbl("Three essayists", ["Writer", "Work", "Voice"], [["{清少納言|せいしょうなごん}", "the Pillow Book", "sensory, lists, をかし"], ["{兼好|けんこう}", "Essays in Idleness", "wry, practical lessons"], ["{鴨長明|かものちょうめい}", "An Account of My Hut", "grave, Buddhist, あはれ"]])),
    "c2-heike-monogatari": table("Battle narrative", tbl("The style of the Heike", ["Feature", "Example"], [["Buddhist terms", "{諸行無常|しょぎょうむじょう}, {盛者必衰|じょうしゃひっすい}"], ["parallel lines", "おごれる{人|ひと}も…たけき{者|もの}も…"], ["sound words", "ひやうど, よつぴいて"], ["paired scenes", "{沖|おき}には{平家|へいけ}…{陸|くが}には{源氏|げんじ}"]])),
    "c2-genji-monogatari": table("Honorifics instead", tbl("Honorifics that tell you who", ["Form", "Shows respect to", "Example"], [["〜たまふ", "the subject", "{時|とき}めきたまふ"], ["さぶらふ", "the one served", "{帝|みかど}にさぶらふ"], ["〜させたまふ", "the highest (double)", "{流|なが}させたまふ"], ["{御|おおん}", "the noun's owner", "{御時|おおんとき}"]])),
    "c2-oku-no-hosomichi": table("Hiraizumi", tbl("The Narrow Road at a glance", ["Passage", "Idea"], [["{月日|つきひ}は{百代|はくたい}の{過客|かかく}", "time itself is a traveler"], ["{旅|たび}を{栖|すみか}とす", "life on the road"], ["そぞろ{神|がみ}", "restlessness takes over"], ["{夏草|なつくさ}や", "glory turns to grass"]])),
    "c2-practice-classics-prose": table("Guided translation", tbl("The tree-climber, line by line", ["Classical", "Modern"], [["あやまちすな", "{失敗|しっぱい}するな"], ["{心|こころ}して{降|お}りよ", "{気|き}をつけて{降|お}りろ"], ["{飛|と}び{降|お}るとも{降|お}りなん", "{飛|と}び{降|お}りても{降|お}りられるだろう"], ["やすき{所|ところ}になりて", "{簡単|かんたん}なところまで{来|き}て"], ["{聖人|せいじん}の{戒|いまし}めにかなへり", "{聖人|せいじん}の{教|おし}えに{合|あ}っている"]])),
    "c2-classical-vocab-false-friends-unit-review": unitCheck(intro(7, "the great classics"), U7_CHECK,
      [tbl("Unit 7 at a glance", ["Work", "Remember"], [["false friends", "ありがたし rare; うつくし endearing"], ["the Pillow Book", "seasons and lists, をかし"], ["Essays in Idleness", "Kenkō's practical lessons"], ["An Account of My Hut", "the river and the foam"], ["the Heike", "impermanence, battle sounds"], ["Genji", "honorifics instead of names"], ["the Narrow Road", "time as a traveler, {夏草|なつくさ}や"]])]),
  },
);

// ---------------------------------------------------------------- Unit 8
const U8_CHECK: Exercise[] = [
  hear("{温|たず}ねて{故|ふる}きを{知|し}る。", "Listen. Which saying is this part of?", ["Study the old to understand the new.", "Old friends are best.", "Do not forget your parents.", "Know when to stop."], "{故|ふる}きを{温|たず}ねて{新|あたら}しきを{知|し}る: the Analects."),
  hear("どちらの{案|あん}も{五十歩百歩|ごじっぽひゃっぽ}だ。", "Listen. What does the speaker think?", ["Neither plan is really better.", "The first plan is far better.", "Both plans are excellent.", "The plans are a hundred steps apart."], "{五十歩百歩|ごじっぽひゃっぽ}: much the same, from Mencius."),
  hear("{春眠|しゅんみん}{暁|あかつき}を{覚|おぼ}えず", "Listen. What is the poet saying?", ["In spring sleep, I didn't notice the dawn.", "I woke before dawn in spring.", "Spring nights are short.", "I can't sleep in spring."], "Meng Haoran's Spring Dawn."),
  dict("{未|いま}だ{生|せい}を{知|し}らず", ["いまだせいをしらず"], "{未|いま}だ…ず: a re-read character."),
  mc("What does the レ mark tell you?", ["Read the next character first, then come back.", "Skip this character.", "This character is read twice.", "Read the whole line backward."], "{読|よ}㆑{書|しょ} → {書|しょ}を{読|よ}む."),
  mc("What do the {一|いち} and {二|に} marks do?", ["Jump over a phrase of two or more characters.", "Mark the first and second lines.", "Show the tone.", "Mark a quotation."], "{登|のぼ}㆓{泰山|たいざん}㆒ → {泰山|たいざん}に{登|のぼ}る."),
  mc("What is a {置|お}き{字|じ}?", ["A character in the Chinese that is not read aloud.", "A character read twice.", "A character written in katakana.", "A character that marks a question."], "{於|お}, {而|じ}, {矣|い} often go unread."),
  mc("Which character is read twice, as いまだ…ず?", ["{未|み}", "{不|ふ}", "{無|む}", "{非|ひ}"], "{未|いま}だ…ず: not yet."),
  mc("{須|すべか}らく…べし means...", ["by all means should", "never", "not yet", "just like"], "{須|すべか}らく is read again as べし."),
  mc("{書|か}き{下|くだ}し{文|ぶん} is written...", ["in classical Japanese, in Japanese word order", "in modern Japanese", "in Chinese order", "only in katakana"], "Kakikudashi is the kanbun rewritten as bungo."),
  mc("At what age, says the Analects, did Confucius stop having doubts?", ["forty", "thirty", "fifty", "sixty"], "{四十|しじゅう}にして{惑|まど}わず: {不惑|ふわく}."),
  pairs("Match the idiom to its story.", [["{矛盾|むじゅん}", "the spear and the shield"], ["{蛇足|だそく}", "feet drawn on a snake"], ["{推敲|すいこう}", "push or knock at the gate"], ["{漁夫|ぎょふ}の{利|り}", "the fisherman catches both"]], "Idioms from kanbun stories."),
  wo(["{朋|とも}{有|あ}り", "{遠方|えんぽう}より", "{来|き}たる、", "{亦|ま}た{楽|たの}しからずや。"], "When a friend comes from afar, is it not a joy?", "The Analects, second line."),
  tr("Seeing once is better than hearing a hundred times.", "{百聞|ひゃくぶん}は{一見|いっけん}に{如|し}かず。", ["ひゃくぶんはいっけんにしかず。", "{百聞|ひゃくぶん}は{一見|いっけん}にしかず。"], "{如|し}かず: is not equal to.", "Write the saying in Japanese."),
  fb("{子|し}{曰|いわ}く、{学|まな}びて{時|とき}に{之|これ}を{習|なら}う、{亦|ま}た{説|よろこ}ばしから___。", "ずや", [], "ずや: is it not…? A rhetorical question.", "Complete the first line of the Analects."),
  Say("{国|くに}{破|やぶ}れて{山河|さんが}{在|あ}り", "The country is broken, but the mountains and rivers remain.", "Du Fu's Spring View, which Bashō quoted at Hiraizumi."),
  Say("{和|わ}を{以|もっ}て{貴|とうと}しと{為|な}す。", "Harmony is to be valued above all.", "Prince Shōtoku's constitution: kanbun written by a Japanese."),
  say("{過|す}ぎたるは{猶|なお}{及|およ}ばざるがごとし。", "{猶|なお}…ごとし: a re-read character.", "Say it in Japanese: \"Going too far is as bad as falling short.\""),
];
add(
  { "c2-kanbun-intro-unit-review": "show you can read kanbun: return marks, katakana endings, unread and re-read characters, the Analects, Chinese poems and the idioms they left in Japanese, by ear, aloud and in writing." },
  {
    "c2-kanbun-intro": table("Why the order", tbl("Chinese order and Japanese order", ["Compound", "Chinese order", "Read in Japanese"], [["{読書|どくしょ}", "read + book", "{書|しょ}を{読|よ}む"], ["{登山|とざん}", "climb + mountain", "{山|やま}に{登|のぼ}る"], ["{無人|むじん}", "no + person", "{人|ひと}{無|な}し"], ["{不安|ふあん}", "not + at ease", "{安|やす}からず"], ["{非常|ひじょう}", "not + usual", "{常|つね}に{非|あら}ず"]], "Bare text, marked text, then {書|か}き{下|くだ}し{文|ぶん}.")),
    "c2-kaeriten": table("The 上下 marks", tbl("Return marks", ["Mark", "Does", "Example"], [["レ", "read the next one first", "{読|よ}㆑{書|しょ} → {書|しょ}を{読|よ}む"], ["{一|いち}, {二|に}", "jump back over a phrase", "{登|のぼ}㆓{泰山|たいざん}㆒ → {泰山|たいざん}に{登|のぼ}る"], ["{上|じょう}, {下|げ}", "a jump around a {一|いち}{二|に} jump", "{有|あ}㆘…㆓…㆒{者|もの}㆖"]])),
    "c2-okurigana-kanbun": table("置き字", tbl("Writing kakikudashi", ["Rule", "Example"], [["katakana endings become hiragana", "{過|あやま}チテ → {過|あやま}ちて"], ["auxiliaries from kanji go into hiragana", "{不|ず} → ず, {可|べ}し → べし"], ["unread characters are dropped", "{於|お}, {而|じ}, {矣|い}"], ["kept as kanji", "nouns, verbs, {如|し}かず"]])),
    "c2-saidokumoji": table("Should, must", tbl("Re-read characters", ["Kanji", "First reading", "Second reading", "Means"], [["{未|み}", "いまだ", "ず", "not yet"], ["{将|しょう}", "まさに", "す (〜んとす)", "about to"], ["{当|とう}", "まさに", "べし", "ought to"], ["{応|おう}", "まさに", "べし", "surely"], ["{須|しゅ}", "すべからく", "べし", "by all means should"], ["{宜|ぎ}", "よろしく", "べし", "had best"], ["{猶|ゆう}", "なお", "ごとし", "just like"], ["{盍|こう}", "なんぞ", "ざる", "why not"]])),
    "c2-practice-kanbun-basics": table("Step by step", tbl("From bare text to kakikudashi", ["Step", "Do"], [["1", "find the verb and its object"], ["2", "follow the return marks"], ["3", "add the katakana endings"], ["4", "drop the unread characters"], ["5", "write it in hiragana and kanji"]])),
    "c2-rongo": table("A life by decades", tbl("A life by decades", ["Age", "Line", "Word today"], [["15", "{学|がく}に{志|こころざ}す", "{志学|しがく}"], ["30", "{立|た}つ", "{而立|じりつ}"], ["40", "{惑|まど}わず", "{不惑|ふわく}"], ["50", "{天命|てんめい}を{知|し}る", "{知命|ちめい}"], ["60", "{耳|みみ}{順|したが}う", "{耳順|じじゅん}"], ["70", "{矩|のり}を{踰|こ}えず", "{従心|じゅうしん}"]])),
    "c2-kanshi": table("Forms: quatrains", tbl("Forms of Chinese poems", ["Form", "Lines", "Characters a line"], [["{五言絶句|ごごんぜっく}", "4", "5"], ["{七言絶句|しちごんぜっく}", "4", "7"], ["{五言律詩|ごごんりっし}", "8", "5"], ["{七言律詩|しちごんりっし}", "8", "7"]], "{起承転結|きしょうてんけつ}: open, develop, turn, close.")),
    "c2-kanbun-idioms": table("推敲", tbl("Idioms from kanbun stories", ["Idiom", "Story", "Means today"], [["{矛盾|むじゅん}", "a spear that pierces all, a shield nothing pierces", "contradiction"], ["{蛇足|だそく}", "a man draws feet on his snake and loses", "something unneeded"], ["{五十歩百歩|ごじっぽひゃっぽ}", "fleeing fifty steps or a hundred", "much the same"], ["{推敲|すいこう}", "push or knock at the gate", "polishing a text"], ["{漁夫|ぎょふ}の{利|り}", "a fisherman catches the bird and the clam", "a third party gains"]])),
    "c2-practice-kanbun": table("Kanbun style in modern", tbl("Kanbun words in modern prose", ["Word", "Means", "Example"], [["{故|ゆえ}に", "therefore", "{故|ゆえ}に…"], ["{況|いわ}んや", "let alone", "{況|いわ}んや{子供|こども}をや"], ["{而|しか}して", "and then", "{而|しか}して…"], ["{蓋|けだ}し", "surely, indeed", "{蓋|けだ}し{名言|めいげん}"], ["{須|すべか}らく", "by all means", "{須|すべか}らく{範|はん}を{示|しめ}すべし"], ["を{以|もっ}て", "with, as of", "{署名|しょめい}の{日|ひ}を{以|もっ}て"]])),
    "c2-kanbun-intro-unit-review": unitCheck(intro(8, "kanbun"), U8_CHECK,
      [tbl("Unit 8 at a glance", ["Topic", "Remember"], [["kanbun", "Chinese text read as Japanese"], ["return marks", "レ, {一|いち}{二|に}, {上|じょう}{下|げ}"], ["kakikudashi", "bungo in Japanese order"], ["unread characters", "{於|お}, {而|じ}, {矣|い}"], ["re-read characters", "{未|いま}だ…ず, {当|まさ}に…べし"], ["the Analects", "{学|まな}びて{時|とき}に{之|これ}を{習|なら}う"], ["idioms", "{矛盾|むじゅん}, {蛇足|だそく}, {推敲|すいこう}"]])]),
  },
);

// ---------------------------------------------------------------- Unit 12
const U12_CHECK: Exercise[] = [
  hear("{今日|きょう}は{行|い}かへん。", "Listen. What does the speaker mean?", ["I'm not going today.", "I'm going today.", "I went today.", "Let's go today."], "へん: the Kansai negative, = {行|い}かない."),
  hear("{明日|あした}、{雨|あめ}{降|ふ}るんちゃう？", "Listen. What is the speaker saying?", ["Isn't it going to rain tomorrow?", "It won't rain tomorrow.", "It rained yesterday.", "Stop the rain tomorrow."], "〜んちゃう？ = 〜んじゃない？"),
  hear("{先生|せんせい}、もう{来|き}はった？", "Listen. What does はった show?", ["Light respect for the teacher.", "That the teacher is angry.", "A command.", "The speaker's humility."], "はる: everyday Kansai respect."),
  dict("ほな、また{明日|あした}な。", ["ほな、またあしたな。"], "ほな = じゃあ."),
  mc("What is the Kansai version of だ?", ["や", "じゃ", "どす", "べ"], "{雨|あめ}や, {先生|せんせい}やで."),
  mc("{何|なに}{言|い}うてんの? Which standard form matches {言|い}うて?", ["{言|い}って", "{言|い}わないで", "{言|い}えて", "{言|い}おう"], "Kansai keeps the old ウ音便: {言|い}うて, {買|こ}うて."),
  mc("{遅|おそ}なるよって、{先|さき}に{寝|ね}とき. What does よって mean?", ["because", "although", "if", "until"], "さかい and よって: Kansai から."),
  mc("Which is the Osaka negative of する?", ["せえへん", "しいひん", "せん", "できひん"], "Osaka せえへん; Kyoto しいひん."),
  mc("そんなうまい{話|はなし}、あるかいな. What is the speaker saying?", ["As if there's a deal that good!", "There's a great deal here.", "Where is the deal?", "I want that deal."], "かいな: an exasperated as if."),
  mc("A Kyoto host offers ぶぶ{漬|づ}けでもどうどす? What might it hint?", ["That it is time to go home.", "That dinner is about to start.", "That you should stay the night.", "That the host is hungry."], "The legendary Kyoto hint."),
  mc("{使|つか}ったらなおしといて. In Kansai, なおす here means...", ["put it back", "repair it", "throw it away", "wash it"], "A Kansai false friend."),
  pairs("Match the Kansai word to standard Japanese.", [["ほんま", "{本当|ほんとう}"], ["めっちゃ", "とても"], ["しんどい", "つらい, {疲|つか}れた"], ["かまへん", "かまわない"]], "Everyday Kansai words."),
  wo(["ずっと", "{前|まえ}から", "{好|す}きや", "ねん。"], "I've loved you for a long time, you know.", "やねん: Kansai のだ."),
  tr("Making money?", "{儲|もう}かりまっか。", ["もうかりまっか。", "{儲|もう}かりまっか"], "The old Osaka merchants' greeting.", "Write the Osaka greeting in Japanese."),
  fb("{昨日|きのう}は{一日中|いちにちじゅう}{雨|あめ}___。", "やった", [], "やった: the past of や.", "Complete in Kansai: it rained all day yesterday."),
  Say("なんでやねん！", "Why on earth?!", "The classic tsukkomi line."),
  Say("まいど、おおきに。", "Thanks very much, come again.", "A shopkeeper's thanks."),
  say("ぼちぼちでんな。", "The stock reply to {儲|もう}かりまっか.", "Say the Osaka reply in Japanese: \"So-so, you know.\""),
];
add(
  { "c2-kansai-intro-unit-review": "show you can follow Kansai Japanese: や and やねん, the へん negatives, さかい and よって, やん, で and わ, everyday Kansai words, はる, and Kyoto speech, by ear, aloud and in writing." },
  {
    "c2-kansai-intro": table("How it sounds", tbl("Kansai sounds at a glance", ["Feature", "Example", "Standard"], [["one-syllable words stretch", "{目|め}え, {手|て}え, {蚊|か}あ", "{目|め}, {手|て}, {蚊|か}"], ["ええ for いい", "ええ{天気|てんき}", "いい{天気|てんき}"], ["different pitch", "{箸|はし} and {橋|はし} swap", "-"], ["clear す", "です, ます with the u voiced", "-"]])),
    "c2-kansai-copula": table("The merchant forms", tbl("The Kansai copula", ["Kansai", "Standard"], [["や", "だ"], ["やった", "だった"], ["やろ", "だろう"], ["やねん", "なんだ"], ["やってん", "だったんだ"], ["でっか, でんな, まっせ", "ですか, ですね, ますよ"]])),
    "c2-kansai-negatives": table("ひん, and the", tbl("Kansai negatives", ["Verb", "Kansai", "Standard"], [["{行|い}く", "{行|い}かへん, {行|い}かん", "{行|い}かない"], ["{見|み}る", "{見|み}いひん (Kyoto), {見|み}えへん", "{見|み}ない"], ["する", "せえへん (Osaka), しいひん (Kyoto)", "しない"], ["{来|く}る", "{来|け}えへん (Osaka), {来|き}いひん (Kyoto)", "{来|こ}ない"], ["ある", "あらへん", "ない"], ["できる", "でけへん", "できない"]], "Past: {行|い}かへんかった; must: {行|い}かなあかん.")),
    "c2-kansai-reasons-emphasis": table("やん, で", tbl("Kansai endings", ["Ending", "Standard", "Example"], [["さかい, よって", "から", "{雨|あめ}やさかい"], ["ねん", "のだ", "{行|い}くねん"], ["やん", "じゃない", "ええやん"], ["で", "よ", "{行|い}くで"], ["わ", "よ (anyone)", "{帰|かえ}るわ"], ["がな, かいな", "exasperated よ; as if", "{知|し}らんがな"]])),
    "c2-kansai-vocab-1": table("おおきに", tbl("Kansai words, part 1", ["Kansai", "Standard"], [["ほんま", "{本当|ほんとう}"], ["めっちゃ, ごっつ", "とても"], ["えらい", "ひどい, すごい"], ["あかん", "だめ"], ["しんどい", "つらい, {疲|つか}れた"], ["おおきに", "ありがとう"], ["ほな", "じゃあ"], ["しゃあない", "しかたない"]])),
    "c2-practice-kansai-basics": table("The sound changes", tbl("Sound changes", ["Kansai", "Standard"], [["{買|こ}うて", "{買|か}って"], ["もろた", "もらった"], ["はよ", "{早|はや}く"], ["{遅|おそ}なる", "{遅|おそ}くなる"], ["{高|たか}ない", "{高|たか}くない"], ["{行|い}ってもた", "{行|い}ってしまった"]])),
    "c2-kansai-vocab-2": table("People, things", tbl("Kansai words, part 2", ["Kansai", "Standard"], [["なんぼ", "いくら"], ["まける", "{値引|ねび}きする"], ["ぎょうさん", "たくさん"], ["ちゃう", "{違|ちが}う"], ["かまへん", "かまわない"], ["いらち", "せっかち"], ["けったいな", "{変|へん}な"], ["ほかす", "{捨|す}てる"], ["なおす", "{片付|かたづ}ける"]])),
    "c2-kansai-honorific-haru": table("Forming はる", tbl("はる", ["Verb", "Osaka", "Kyoto"], [["{行|い}く", "{行|い}かはる", "{行|い}かはる, {行|い}きはる"], ["{来|く}る", "{来|き}はる", "{来|き}はる"], ["する", "しはる, してはる", "しはる"], ["いる", "いてはる", "いたはる"]], "Lighter than いらっしゃる; Kyoto uses it even for family and animals.")),
    "c2-kyoto-ben": table("どす, おす", tbl("Kyoto endings", ["Kyoto", "Standard"], [["どす", "です"], ["おす", "あります, です"], ["〜え", "〜よ (soft)"], ["おいでやす, おこしやす", "いらっしゃいませ"], ["〜とくれやす", "〜てください"], ["{堪忍|かんにん}", "ごめん"]])),
    "c2-practice-kansai": table("A manzai routine", tbl("Kansai in the wild", ["Setting", "Listen for"], [["manzai", "なんでやねん, もうええわ"], ["a market", "なんぼ, まけて, まいど"], ["a phone call home", "へん, さかい, はる, {気|き}ぃつけや"]])),
    "c2-kansai-intro-unit-review": unitCheck(intro(12, "Kansai Japanese"), U12_CHECK,
      [tbl("Unit 12 at a glance", ["Kansai", "Standard"], [["や, やねん", "だ, なんだ"], ["〜へん", "〜ない"], ["さかい, よって", "から"], ["やん, で, わ", "じゃない, よ"], ["ほんま, めっちゃ, あかん", "{本当|ほんとう}, とても, だめ"], ["〜はる", "light respect"], ["どす, おす", "Kyoto です"]])]),
  },
);

// ---------------------------------------------------------------- Unit 13
const U13_CHECK: Exercise[] = [
  hear("{明日|あした}、{町|まち}さいぐべ。", "Listen. Where is this speaker from, and what do they say?", ["Tohoku: let's go into town tomorrow.", "Kansai: I'm not going to town.", "Hakata: I went to town.", "Nagoya: town is expensive."], "さ = へ, いぐ = {行|い}く, べ = let's."),
  hear("{雨|あめ}が{降|ふ}りよる。", "Listen. In Hiroshima, what does {降|ふ}りよる tell you?", ["It is raining right now.", "It has rained and everything is wet.", "It will rain later.", "It never rains."], "よる: action in progress; とる: the result."),
  hear("{好|す}いとうよ。", "Listen. What is this Hakata speaker saying?", ["I love you.", "I hate it.", "I'm leaving.", "It's cold."], "とう = ている, {好|す}く = {好|す}き."),
  dict("めんそーれ、{沖縄|おきなわ}へ！", ["めんそーれ、おきなわへ！", "めんそーれ、おきなわへ"], "めんそーれ: welcome, in Okinawan."),
  mc("{雨|あめ}じゃけえ{行|い}かん. Where is the speaker probably from?", ["Hiroshima", "Osaka", "Sendai", "Nagoya"], "じゃ and けえ point to Hiroshima."),
  mc("{金魚|きんぎょ}が{死|し}んどる. What does this Hiroshima line mean?", ["The goldfish is dead.", "The goldfish is dying.", "The goldfish will die.", "The goldfish is swimming."], "とる: the resulting state."),
  mc("In Hiroshima, {先生|せんせい}が{来|き}ちゃった means...", ["The teacher has come (respectful).", "The teacher came by mistake.", "The teacher has gone home.", "The teacher is not coming."], "ちゃった here is respect, not しまった."),
  mc("{高|たか}かばってん、ちかっぱうまか. What does ばってん mean?", ["but", "so", "if", "very"], "Kyushu ばってん = けれども."),
  mc("In Nagoya, でらうみゃあ means...", ["really tasty", "very expensive", "a bit cold", "too far"], "でら = very; うみゃあ = うまい."),
  mc("In Tohoku, このゴミ、なげといて asks you to...", ["throw the trash away", "throw the trash at someone", "keep the trash", "carry the trash home"], "なげる = {捨|す}てる."),
  mc("Why is Okinawan often called a separate language?", ["Mainland speakers can't follow it at all.", "It has no kanji.", "It is not related to Japanese.", "It is only written, never spoken."], "Same family, but not mutually intelligible."),
  pairs("Match the dialect ending to its region.", [["べ", "Tohoku"], ["けえ", "Hiroshima"], ["ばい", "Hakata"], ["ぜよ", "Tosa"]], "Endings are the fastest clue."),
  wo(["{雨|あめ}", "{降|ふ}っとるで、", "{傘|かさ}", "{持|も}ってきゃあ。"], "It's raining, so take an umbrella. (Nagoya)", "で = から; {持|も}ってきゃあ = {持|も}って{行|い}きなさい."),
  tr("Let's go together. (Tohoku)", "{一緒|いっしょ}に{行|い}ぐべ。", ["いっしょにいぐべ。", "{一緒|いっしょ}に{行|い}ぐべ"], "べ = let's, {行|い}ぐ for {行|い}く.", "Write it in Tohoku Japanese."),
  fb("そう___。", "じゃっど", ["じゃっど"], "じゃっど: Kagoshima だよ.", "Complete in Kagoshima speech: that's right."),
  Say("じゃけえ{言|ゆ}うたじゃろ。", "That's what I told you, isn't it?", "Hiroshima じゃけえ = だから."),
  Say("なんくるないさ。", "It'll work out.", "The best-known Okinawan saying."),
  say("{今|いま}{何|なに}しよーと？", "Hakata: what are you doing right now?", "Say it in Hakata Japanese: \"What are you doing right now?\""),
];
add(
  { "c2-dialect-map-unit-review": "show you can place a speaker on Japan's dialect map: east and west, Tohoku, Hiroshima, Hakata, Nagoya, Tosa, Kagoshima and Okinawa, by ear, aloud and in writing." },
  {
    "c2-dialect-map": table("East and West", tbl("East and west", ["Feature", "East", "West"], [["copula", "だ", "じゃ, や"], ["negative", "{行|い}かない", "{行|い}かん, {行|い}かへん"], ["to be (people)", "いる", "おる"], ["past of {買|か}う", "{買|か}った", "{買|こ}うた"]], "Most Japanese dialects split along this line, roughly at the Japan Alps.")),
    "c2-tohoku-ben": table("だべ, んだ", tbl("Tohoku at a glance", ["Tohoku", "Standard"], [["〜べ", "〜よう, 〜だろう"], ["んだ", "そうだ"], ["〜さ", "〜へ, 〜に"], ["おら", "{俺|おれ}, {私|わたし}"], ["めんこい", "かわいい"], ["しゃっこい", "{冷|つめ}たい"], ["こわい", "{疲|つか}れた"], ["なげる", "{捨|す}てる"]], "Sounds: し and す merge; か and た voice to が and だ.")),
    "c2-hiroshima-ben": table("よる and とる", tbl("Two kinds of ている", ["Form", "Means", "Example"], [["〜よる", "in progress right now", "{死|し}による: is dying"], ["〜とる", "the result is there", "{死|し}んどる: is dead"]], "Standard ている covers both; Hiroshima splits them.")),
    "c2-hakata-ben": table("ばい and たい", tbl("Hakata at a glance", ["Hakata", "Standard"], [["ばい", "よ (news to you)"], ["たい", "よ (as you know)"], ["〜と？", "〜の？"], ["〜とう", "〜ている"], ["けん", "から"], ["ばってん", "けれども"], ["よか, うまか", "いい, うまい"], ["〜んしゃい", "〜なさい"]])),
    "c2-practice-dialects-1": table("A checklist", tbl("It's raining, so I'm not going", ["Region", "Sentence", "Clues"], [["standard", "{雨|あめ}だから{行|い}かない", "-"], ["Kansai", "{雨|あめ}やから{行|い}かへん", "や, へん"], ["Hiroshima", "{雨|あめ}じゃけえ{行|い}かん", "じゃ, けえ"], ["Fukuoka", "{雨|あめ}やけん{行|い}かん", "けん"], ["Tohoku", "{雨|あめ}だがら{行|い}がねぇ", "voiced が"]])),
    "c2-nagoya-ben": table("だがや", tbl("Nagoya at a glance", ["Nagoya", "Standard"], [["でら", "とても"], ["うみゃあ", "うまい"], ["だがや", "だよ"], ["〜で", "〜から"], ["〜なかん", "〜なければならない"], ["〜たらかん", "〜てはいけない"], ["〜まい", "〜よう"], ["えらい", "{疲|つか}れた"]], "ai and ae sounds turn into みゃあ, でゃあ.")),
    "c2-tosa-kagoshima": table("Tosa", tbl("Tosa and Kagoshima", ["Region", "Dialect", "Standard"], [["Tosa", "ぜよ", "だよ"], ["Tosa", "〜き", "〜から"], ["Tosa", "〜ゆう / 〜ちゅう", "〜ている (in progress / result)"], ["Kagoshima", "じゃっど", "だよ"], ["Kagoshima", "ごわす", "ございます"], ["Kagoshima", "おい", "{俺|おれ}"]])),
    "c2-okinawa-language": table("Okinawan words", tbl("Okinawan words everyone knows", ["Okinawan", "Means"], [["めんそーれ", "welcome"], ["はいさい", "hello (man)"], ["にふぇーでーびる", "thank you"], ["ちばりよー", "do your best"], ["なんくるないさ", "it'll work out"], ["でーじ", "very (Okinawan Japanese)"], ["だからよー", "exactly (Okinawan Japanese)"]])),
    "c2-practice-dialects": table("Translating", tbl("Ways to translate dialect", ["Choice", "Gain", "Loss"], [["plain English", "clear", "the color is gone"], ["a real English dialect", "color", "wrong place and image"], ["a note in the narration", "honest", "less vivid"]])),
    "c2-dialect-map-unit-review": unitCheck(intro(13, "Japan's dialects"), U13_CHECK,
      [tbl("Unit 13 at a glance", ["Region", "Clues"], [["Tohoku", "べ, んだ, さ"], ["Hiroshima", "じゃけえ, よる / とる"], ["Hakata", "ばい, たい, と？, ばってん"], ["Nagoya", "でら, だがや, みゃあ"], ["Tosa", "ぜよ, き"], ["Kagoshima", "じゃっど, ごわす"], ["Okinawa", "めんそーれ, なんくるないさ"]])]),
  },
);

// ---------------------------------------------------------------- Unit 14
const U14_CHECK: Exercise[] = [
  hear("わしがこのロボットを{作|つく}ったのじゃ。", "Listen. What kind of character is speaking?", ["An old professor", "A rich young lady", "A samurai", "A junior at work"], "わし and のじゃ: professor speech."),
  hear("ごきげんよう、{皆様|みなさま}。", "Listen. What kind of character is speaking?", ["A rich young lady", "A country boy", "A tough young man", "A ninja"], "ごきげんよう: young lady speech."),
  hear("かたじけない。この{恩|おん}は{一生|いっしょう}{忘|わす}れぬ。", "Listen. What is the speaker saying?", ["I'm in your debt; I'll never forget it.", "I'm sorry; I forgot.", "Don't forget me.", "I don't owe you anything."], "かたじけない: samurai thanks."),
  dict("{了解|りょうかい}っす。", ["りょうかいっす。", "りょうかいっす"], "っす: a junior's casual です."),
  mc("{拙者|せっしゃ}, {某|それがし}, お{主|ぬし}: which voice uses these?", ["samurai", "professor", "young lady", "princess"], "Period pronouns."),
  mc("Why do heroes usually speak standard Japanese?", ["So readers can identify with them.", "Because role language is rude.", "Because they are from Tokyo.", "Because standard is older."], "The unmarked hero; the marked supporting cast."),
  mc("わらわは{退屈|たいくつ}じゃ. Who says this?", ["a princess", "a sumo wrestler", "a court noble", "a sidekick"], "わらわ: a princess's I."),
  mc("{怒|おこ}ったとたん、{彼女|かのじょ}の「ですわ」が{消|き}えた. What does this show?", ["Her mask slipped.", "She became more polite.", "She switched to a dialect.", "She stopped talking."], "A voice that breaks shows real feeling."),
  mc("Which is fine in real life, not only in fiction?", ["{了解|りょうかい}っす (to a friendly senior)", "{拙者|せっしゃ}、{参|まい}る", "わたくし、{存|ぞん}じませんわ", "わしは{知|し}らんのじゃ"], "っす moved from fiction into real speech."),
  mc("Which way of talking does the course call a discriminatory stereotype?", ["the 〜ある speech for Chinese characters", "っす", "ござる", "かしら"], "Avoid it in your own writing."),
  mc("Real young women today usually say...", ["{行|い}くよ", "{行|い}くわよ", "{行|い}きますわ", "{行|い}くでござる"], "わよ is mostly a fiction voice now."),
  pairs("Match the ending to the character.", [["ナリ", "Korosuke"], ["だってばよ", "Naruto"], ["であります", "Keroro"], ["でやんす", "a sidekick"]], "Trademark endings."),
  wo(["わしは", "その{秘密|ひみつ}を", "{知|し}って", "おる。"], "I know the secret. (professor)", "おる for いる."),
  tr("I know the secret. (young lady)", "わたくし、その{秘密|ひみつ}を{存|ぞん}じておりますの。", ["わたくし、そのひみつをぞんじておりますの。", "わたくしはその{秘密|ひみつ}を{存|ぞん}じておりますの。"], "わたくし, {存|ぞん}じる, ますの.", "Write it in young lady speech."),
  fb("{勝負|しょうぶ}はこれから___。", "だぜ", ["だぜ"], "だぜ: the tough young man.", "Complete it as a brash young man: the real fight starts now."),
  Say("いざ、{参|まい}る！", "Have at you!", "A samurai about to attack."),
  Say("{明日|あした}は{晴|は}れるかしら。", "I wonder if it'll be sunny tomorrow.", "かしら: the fiction women's I wonder."),
  say("{心配|しんぱい}はいらん。わしがついておる。", "Old professor: no need to worry, I'm right here.", "Say it as an old professor: \"No need to worry. I'm right here with you.\""),
];
add(
  { "c2-yakuwarigo-intro-unit-review": "show you can tell who is talking from role language: professor, young lady, samurai, princess, fiction men's and women's speech, trademark endings and っす, and choose a voice in translation, by ear, aloud and in writing." },
  {
    "c2-yakuwarigo-intro": table("Speech that tells", tbl("Common role voices", ["Voice", "I", "Endings"], [["old professor", "わし", "じゃ, おる, のう"], ["rich young lady", "わたくし", "ですわ, ですの, ごきげんよう"], ["samurai", "{拙者|せっしゃ}", "ござる, ござらぬ"], ["tough young man", "{俺|おれ}", "ぜ, ぞ"], ["country bumpkin", "おら", "だ, べ"]], "Nobody really talks like this; readers know the types anyway.")),
    "c2-hakase-go": table("The core kit", tbl("Professor speech", ["Professor", "Standard"], [["わし", "{私|わたし}"], ["じゃ", "だ"], ["じゃろう", "だろう"], ["おる", "いる"], ["{知|し}らん, {知|し}らぬ", "{知|し}らない"], ["のう", "ね"], ["〜なんだ", "〜なかった"]])),
    "c2-ojousama-go": table("The sound of money", tbl("Young lady speech", ["Young lady", "Standard"], [["わたくし", "{私|わたし}"], ["ですわ", "です"], ["ですの", "なんです"], ["ですこと", "ですね (admiring)"], ["ごきげんよう", "こんにちは, さようなら"], ["ごめんあそばせ", "ごめんなさい"], ["よくってよ", "いいわよ"]])),
    "c2-samurai-go": table("Pronouns and", tbl("Samurai speech", ["Samurai", "Standard"], [["{拙者|せっしゃ}, {某|それがし}", "{私|わたし}"], ["お{主|ぬし}, {貴殿|きでん}", "あなた"], ["ござる", "ある, です"], ["ござらぬ", "ない"], ["かたじけない", "ありがとう"], ["{御意|ぎょい}", "はい, かしこまりました"], ["{待|ま}たれよ", "{待|ま}ってください"]])),
    "c2-practice-role-language-1": table("One line", tbl("I know the secret", ["Voice", "Line"], [["standard", "{私|わたし}はその{秘密|ひみつ}を{知|し}っている"], ["professor", "わしはその{秘密|ひみつ}を{知|し}っておる"], ["young lady", "わたくし、その{秘密|ひみつ}を{存|ぞん}じておりますの"], ["samurai", "{拙者|せっしゃ}、その{秘密|ひみつ}を{存|ぞん}じてござる"], ["princess", "わらわはその{秘密|ひみつ}を{知|し}っておるのじゃ"], ["young man", "{俺|おれ}、その{秘密|ひみつ}{知|し}ってるぜ"]])),
    "c2-gender-speech-fiction": table("Fictional women", tbl("Fiction speech and real speech", ["Fiction women", "Fiction men", "Real, anyone"], [["{行|い}くわよ", "{行|い}くぜ", "{行|い}くよ"], ["そうなのよ", "そうなんだぞ", "そうなんだよ"], ["{晴|は}れるかしら", "{晴|は}れるかな", "{晴|は}れるかな"], ["{困|こま}ったわね", "{困|こま}ったな", "{困|こま}ったね"]])),
    "c2-character-quirks": table("Trademark endings", tbl("Endings and who uses them", ["Ending", "Who", "Real life?"], [["ナリ, だってばよ, であります", "one famous character", "no"], ["ニャ, ワン", "animal characters", "only as a joke"], ["でやんす", "sidekick", "no"], ["でごわす", "sumo wrestler", "no"], ["っす", "junior to senior", "yes, casual"]])),
    "c2-role-language-translation": table("Three versions", tbl("Translating role language", ["Direction", "Problem", "Fix"], [["Japanese to English", "わし, ござる have no English form", "add rhythm or a phrase, like \"my boy\""], ["English to Japanese", "too much だわ, のよ sounds old", "pick the voice readers of the original hear"], ["any", "old stereotypes", "leave them out"]])),
    "c2-practice-role-language": table("One message", tbl("Before you write a character", ["Decide", "Example"], [["I", "わし, わたくし, {拙者|せっしゃ}, {自分|じぶん}"], ["endings", "じゃ, ですわ, ござる, っす"], ["when the voice breaks", "anger, fear, honesty"]])),
    "c2-yakuwarigo-intro-unit-review": unitCheck(intro(14, "role language"), U14_CHECK,
      [tbl("Unit 14 at a glance", ["Voice", "Clues"], [["professor", "わし, じゃ, おる"], ["young lady", "わたくし, ですわ, ごきげんよう"], ["samurai", "{拙者|せっしゃ}, ござる, かたじけない"], ["princess", "わらわ, じゃ"], ["fiction women", "わ, わよ, かしら"], ["fiction men", "ぜ, ぞ, たまえ"], ["junior", "っす"]])]),
  },
);

// ---------------------------------------------------------------- Unit 15
const U15_CHECK: Exercise[] = [
  hear("このラーメン、ヤバいくらいうまい。", "Listen. What does ヤバい mean here?", ["amazingly (good)", "dangerously (bad)", "a little", "strangely"], "ヤバい flips: bad news or wow."),
  hear("それ、わかりみが{深|ふか}い。", "Listen. What is the speaker saying?", ["I totally relate to that.", "That is too deep for me.", "I don't understand.", "That's a deep lake."], "〜み turns a feeling into a noun."),
  hear("{収録|しゅうろく}が{三十分|さんじゅっぷん}{押|お}している。", "Listen. In TV jargon, what is happening?", ["The recording is running 30 minutes late.", "The recording ended 30 minutes early.", "They pushed the camera 30 meters.", "The show is 30 minutes long."], "{押|お}す: run late; {巻|ま}く: speed up."),
  dict("あけおめ！ことよろ！", ["あけおめ！ことよろ！", "あけおめ、ことよろ"], "あけましておめでとう, ことしもよろしく."),
  mc("それは{草|くさ}. What does {草|くさ} mean online?", ["That's hilarious.", "That's boring.", "That's fake.", "That's old news."], "w looks like grass: {草|くさ}."),
  mc("{何気|なにげ}ない{一言|ひとこと}で{炎上|えんじょう}した. What happened?", ["One careless remark set off a firestorm online.", "The post went viral in a good way.", "The house caught fire.", "The account was deleted."], "{炎上|えんじょう}: online outrage."),
  mc("{私|わたし}の{推|お}し means...", ["my favorite performer", "my boss", "my rival", "my pushy friend"], "{推|お}し: the one you support."),
  mc("Who would say {花金|はなきん} or ナウい today?", ["Someone joking, or an older speaker", "A teenager, seriously", "A news anchor", "A police officer"], "{死語|しご}: dead words that date you."),
  mc("At work, {会議|かいぎ}をリスケする means...", ["reschedule the meeting", "cancel the meeting", "record the meeting", "lead the meeting"], "リスケ from reschedule."),
  mc("In a police drama, ホシ is...", ["the suspect", "the victim", "the detective", "the search"], "ガイシャ: the victim; ガサ{入|い}れ: a search."),
  mc("Which pronoun is safe for anyone in any setting?", ["{私|わたし}", "{俺|おれ}", "うち", "{自分|じぶん}"], "{私|わたし} never goes wrong."),
  pairs("Match the clipped word to the full form.", [["スマホ", "スマートフォン"], ["{就活|しゅうかつ}", "{就職活動|しゅうしょくかつどう}"], ["{卒論|そつろん}", "{卒業論文|そつぎょうろんぶん}"], ["{学割|がくわり}", "{学生割引|がくせいわりびき}"]], "The two-plus-two rule."),
  wo(["{会議|かいぎ}、", "{来週|らいしゅう}の", "{火曜|かよう}に", "リスケになりました。"], "The meeting's been rescheduled to next Tuesday. (to a colleague)", "Office katakana for a colleague."),
  tr("Please share. (a lost-dog post)", "{拡散希望|かくさんきぼう}。", ["かくさんきぼう。", "{拡散希望|かくさんきぼう}"], "{拡散|かくさん}: spread; {希望|きぼう}: hope for.", "Write the two-word tag in Japanese."),
  fb("「テスト{前|まえ}って{掃除|そうじ}したくなるよね」「___」", "それな", ["それな"], "それな: so true.", "Complete the reply: So true."),
  Say("{急|きゅう}でごめん！", "Sorry it's so last-minute!", "To a friend."),
  Say("{急|きゅう}なご{連絡|れんらく}となり{申|もう}し{訳|わけ}ございません。", "I apologize for the short notice.", "Very formal, to a client."),
  say("{今日|きょう}もおつ〜。", "Very casual good work today.", "Say the very casual \"Good work today\" in Japanese."),
];
add(
  { "c2-wakamono-kotoba-unit-review": "show you can follow how Japanese changes with age, group and job: youth words, clipped words, internet slang, dead words, real gendered speech, work jargon and subcultures, and pick the right register, by ear, aloud and in writing." },
  {
    "c2-wakamono-kotoba": table("Words that flip", tbl("Youth words", ["Word", "Means"], [["ヤバい", "terrible or amazing"], ["えぐい", "incredible"], ["{神|かみ}〜", "amazing ({神対応|かみたいおう})"], ["{鬼|おに}〜", "crazy ({鬼混|おにご}み)"], ["エモい", "nostalgic, poignant"], ["〜み", "a feeling as a noun (つらみ, わかりみ)"], ["それな", "so true"], ["ガチ, マジ", "seriously"]])),
    "c2-ryakugo": table("The two-plus-two", tbl("Clipped words", ["Clipped", "Full"], [["スマホ", "スマートフォン"], ["エアコン", "エアコンディショナー"], ["{就活|しゅうかつ}", "{就職活動|しゅうしょくかつどう}"], ["{卒論|そつろん}", "{卒業論文|そつぎょうろんぶん}"], ["{国連|こくれん}", "{国際連合|こくさいれんごう}"], ["あけおめ", "あけましておめでとう"], ["りょ", "{了解|りょうかい}"], ["ググる, メモる, サボる", "noun + る verbs"]])),
    "c2-net-slang": table("Laughing online", tbl("Internet words", ["Word", "Means"], [["w, {草|くさ}, ワロタ", "lol"], ["バズる", "go viral"], ["{拡散希望|かくさんきぼう}", "please share"], ["{炎上|えんじょう}", "online firestorm"], ["{特定|とくてい}する", "find out who someone is"], ["{推|お}し, {推|お}し{活|かつ}", "fave; supporting a fave"], ["{沼|ぬま}", "a hobby you can't escape"], ["{尊|とうと}い", "too precious"]])),
    "c2-generational-speech": table("What a 死語", tbl("Words that date you", ["Older", "Today"], [["ナウい", "おしゃれ"], ["アベック", "カップル"], ["ズボン", "パンツ"], ["{衣紋掛|えもんか}け", "ハンガー"], ["{写|しゃ}メ", "{写真|しゃしん}"], ["ガラケー", "スマホ"]])),
    "c2-practice-sociolects-1": table("Writing your own", tbl("Who reads the post?", ["Readers", "Style", "Example"], [["friends", "slang, w", "{景色|けしき}えぐかった"], ["anyone", "plain polite", "{頑張|がんば}ります！"], ["clients", "keigo", "リリースいたしました"]])),
    "c2-real-gender-speech": table("Pronouns in real", tbl("Pronouns in real life", ["Pronoun", "Who, where"], [["{私|わたし}", "anyone, any setting"], ["{僕|ぼく}", "men, semi-formal and casual"], ["{俺|おれ}", "men, casual"], ["うち", "girls and women, casual, west Japan"], ["{自分|じぶん}", "sports clubs, some workplaces"]], "Casual endings like よ, ね, じゃん are now shared by everyone.")),
    "c2-occupational-jargon": table("TV and entertainment", tbl("Work jargon", ["World", "Word", "Means"], [["TV", "{押|お}す, {巻|ま}く", "run late; speed up"], ["TV", "バミる", "mark a position with tape"], ["police", "ホシ, ガイシャ", "suspect; victim"], ["police", "ガサ{入|い}れ", "a search"], ["hospital", "オペ, バイタル", "operation; vital signs"], ["office", "リスケ, アサイン, ペンディング", "reschedule, assign, on hold"]])),
    "c2-gyaru-and-subcultures": table("Gyaru", tbl("Subculture words", ["Group", "Word", "Means"], [["gyaru", "ぴえん", "boo-hoo"], ["gyaru", "おけまる", "OK"], ["otaku", "{聖地巡礼|せいちじゅんれい}", "visiting places from an anime"], ["otaku", "ネタバレ", "spoiler"], ["otaku", "{布教|ふきょう}", "getting friends into it"], ["yankii", "{上等|じょうとう}だ", "bring it on"], ["yankii", "パシリ", "gofer"]])),
    "c2-practice-sociolects": table("One message", tbl("The meeting moves to Tuesday", ["To", "Line"], [["a client", "{来週|らいしゅう}{火曜日|かようび}に{変更|へんこう}させていただけますでしょうか"], ["a colleague", "{来週|らいしゅう}の{火曜|かよう}にリスケになりました"], ["a friend", "{来週|らいしゅう}{火曜|かよう}にずらしてもいい？"], ["a grandparent", "{来週|らいしゅう}の{火曜日|かようび}になったよ"]])),
    "c2-wakamono-kotoba-unit-review": unitCheck(intro(15, "how Japanese changes with age, group and job"), U15_CHECK,
      [tbl("Unit 15 at a glance", ["Topic", "Examples"], [["youth words", "ヤバい, エモい, それな"], ["clipped words", "スマホ, {就活|しゅうかつ}, あけおめ"], ["internet", "{草|くさ}, バズる, {炎上|えんじょう}, {推|お}し"], ["dead words", "ナウい, アベック"], ["real gender", "{私|わたし} works for anyone"], ["jargon", "{押|お}す, ホシ, オペ, リスケ"], ["register", "the same news for four readers"]])]),
  },
);

// ---------------------------------------------------------------- Unit 21
const U21_CHECK: Exercise[] = [
  hear("こちらコーヒーでございます。", "Listen. Is this the correct shop keigo?", ["Yes: でございます is right.", "No: it should be になります.", "No: it should be ですわ.", "No: it should be でござる."], "になります is the criticized shop keigo."),
  hear("{父|ちち}がよろしくと{申|もう}しておりました。", "Listen. Why does the speaker use {申|もう}す for their father?", ["He is family, so he is humbled to the listener.", "The father is the listener's boss.", "{申|もう}す is respectful.", "The father is very old."], "Your own side is humbled to outsiders."),
  hear("{心|こころ}よりお{悔|く}やみ{申|もう}し{上|あ}げます。", "Listen. When would you say this?", ["To someone who has lost a family member", "At a wedding", "At New Year", "When starting a new job"], "Safe for any religion."),
  dict("{至急|しきゅう}{手配|てはい}いたします。", ["しきゅうてはいいたします。"], "いたす: humble する."),
  mc("Which is correct?", ["{部長|ぶちょう}がおっしゃったとおりです。", "{部長|ぶちょう}がおっしゃられたとおりです。", "{部長|ぶちょう}が{申|もう}されたとおりです。", "{部長|ぶちょう}が{申|もう}したとおりです。 (to the boss himself)"], "おっしゃられる is double keigo."),
  mc("Which double form has become accepted?", ["お{召|め}し{上|あ}がりください", "ご{覧|らん}になられる", "お{帰|かえ}りになられる", "お{越|こ}しになられる"], "A few doubles are now standard."),
  mc("On the phone to a client, how do you say your boss Sato is out?", ["{佐藤|さとう}は{外出|がいしゅつ}しております。", "{佐藤|さとう}{部長|ぶちょう}は{外出|がいしゅつ}されています。", "{佐藤|さとう}さんはお{出|で}かけになりました。", "{佐藤様|さとうさま}はいらっしゃいません。"], "To outsiders, no title and humble forms."),
  mc("Which is correct?", ["{読|よ}ませていただきます", "{読|よ}まさせていただきます", "{読|よ}まされていただきます", "{読|よ}ませいただきます"], "No extra さ for godan verbs."),
  mc("A customer asks the time of arrival. Which is correct?", ["{何時|なんじ}にいらっしゃいますか。", "{何時|なんじ}に{参|まい}られますか。", "{何時|なんじ}に{伺|うかが}われますか。", "{何時|なんじ}にお{参|まい}りになりますか。"], "{参|まい}る is humble: never for the customer."),
  mc("{崩御|ほうぎょ} is used for the death of...", ["an emperor or empress", "a prince", "any company head", "a famous writer"], "{薨去|こうきょ}: other members of the imperial family."),
  mc("You don't know the family's religion. What do you write on the envelope?", ["{御霊前|ごれいぜん}", "{御仏前|ごぶつぜん}", "{御花料|おはなりょう}", "{御祝儀|ごしゅうぎ}"], "{御霊前|ごれいぜん} is the safe default."),
  pairs("Match the criticized form to the fix.", [["コーヒーになります", "コーヒーでございます"], ["よろしかったでしょうか", "よろしいでしょうか"], ["ご{利用|りよう}できません", "ご{利用|りよう}いただけません"], ["{拝見|はいけん}してください", "ご{覧|らん}ください"]], "Common slips."),
  wo(["{大変|たいへん}ご{迷惑|めいわく}を", "おかけしており、", "{申|もう}し{訳|わけ}", "ございません。"], "We are very sorry for the trouble this has caused you.", "A standard complaint opener."),
  tr("I'm Tanaka. (introducing yourself)", "{田中|たなか}と{申|もう}します。", ["たなかともうします。", "{田中|たなか}と{申|もう}します"], "Not {申|もう}させていただきます.", "Write the clean humble introduction in Japanese."),
  fb("{部長|ぶちょう}の{佐藤|さとう}が___おりました{件|けん}ですが…。", "{申|もう}して", ["もうして"], "{申|もう}す for your own side.", "Complete it: the matter Sato, our department head, mentioned (to a client)."),
  Say("おっしゃるとおりでございます。", "You are quite right.", "Agreeing with an angry customer."),
  Say("{至急|しきゅう}{確認|かくにん}のうえ、{折|お}り{返|かえ}しご{連絡|れんらく}いたします。", "I'll check right away and call you back.", "The phone promise."),
  say("{恐|おそ}れ{入|い}りますが、お{名前|なまえ}をお{伺|うかが}いしてもよろしいでしょうか。", "Asking a caller's name.", "Say it in polite Japanese: \"Excuse me, may I ask your name?\""),
];
add(
  { "c2-double-keigo-unit-review": "show you can handle keigo edge cases: double keigo, させていただく, insiders and outsiders, the imperial register, shop keigo slips, funeral and shrine language, and keigo in the news, by ear, aloud and in writing." },
  {
    "c2-double-keigo": table("What counts", tbl("Double keigo and the fix", ["Double (avoid)", "Single (use)"], [["おっしゃられる", "おっしゃる"], ["ご{覧|らん}になられる", "ご{覧|らん}になる"], ["お{帰|かえ}りになられる", "お{帰|かえ}りになる"], ["お{越|こ}しになられる", "お{越|こ}しになる"]], "Accepted doubles: お{召|め}し{上|あ}がる, お{伺|うかが}いする, お{見|み}えになる.")),
    "c2-sasete-itadaku": table("さ入れ", tbl("させていただく", ["Verb type", "Right", "Wrong (extra さ)"], [["godan", "{読|よ}ませていただく", "{読|よ}まさせていただく"], ["godan", "{行|い}かせていただく", "{行|い}かさせていただく"], ["ichidan", "{考|かんが}えさせていただく", "-"], ["する", "{説明|せつめい}させていただく", "-"]], "Use it when you really ask permission or receive a favor; otherwise いたします is crisper.")),
    "c2-keigo-third-party": table("相対敬語", tbl("Who gets respect", ["Talking about", "To a colleague", "To a client"], [["your boss", "{部長|ぶちょう}はお{帰|かえ}りになりました", "{佐藤|さとう}は{失礼|しつれい}いたしました"], ["your father", "-", "{父|ちち}が{申|もう}しておりました"], ["the emperor", "honored", "honored"]])),
    "c2-imperial-language": table("Titles", tbl("Imperial words", ["Word", "Means"], [["{陛下|へいか}", "Majesty (emperor, empress)"], ["{殿下|でんか}, さま", "Highness; prince or princess"], ["お{言葉|ことば}", "the emperor's address"], ["{御製|ぎょせい}", "the emperor's poem"], ["{御用邸|ごようてい}", "imperial villa"], ["{崩御|ほうぎょ}", "death of an emperor or empress"], ["{薨去|こうきょ}", "death of a prince or princess"]])),
    "c2-practice-keigo-edge-1": table("バイト敬語", tbl("Shop keigo", ["Criticized", "Better"], [["コーヒーになります", "コーヒーでございます"], ["{一万円|いちまんえん}からお{預|あず}かりします", "{一万円|いちまんえん}お{預|あず}かりします"], ["よろしかったでしょうか", "よろしいでしょうか"], ["お{名前|なまえ}のほう", "お{名前|なまえ}を"]])),
    "c2-religious-ceremonial": table("Funeral envelopes", tbl("Funeral envelopes", ["Envelope", "When"], [["{御霊前|ごれいぜん}", "most funerals; religion unknown"], ["{御仏前|ごぶつぜん}", "Buddhist, from day 49; Jōdo Shinshū always"], ["{御花料|おはなりょう}", "Christian"], ["{御玉串料|おたまぐしりょう}", "Shinto"]], "Shrine: two bows, two claps, one bow. Temple: no clapping.")),
    "c2-keigo-over-time": table("Modern shifts", tbl("Five kinds of keigo", ["Kind", "Example"], [["respectful", "いらっしゃる"], ["humble (to them)", "{伺|うかが}う"], ["humble (polite)", "{参|まい}る"], ["polite", "です, ます"], ["beautifying", "お{酒|さけ}, ご{飯|はん}"]])),
    "c2-keigo-written-media": table("News", tbl("Keigo in the media", ["Where", "Style"], [["news report", "plain; keigo only for the imperial family"], ["apology press conference", "お{詫|わ}び{申|もう}し{上|あ}げます, {努|つと}めてまいります"], ["notice to customers", "お{客様|きゃくさま}{各位|かくい}, となっております"], ["business letter", "ご{清栄|せいえい}のこととお{慶|よろこ}び{申|もう}し{上|あ}げます"]])),
    "c2-practice-keigo-edge": table("Handling a complaint", tbl("A complaint, step by step", ["Step", "Line"], [["apologize", "ご{迷惑|めいわく}をおかけし{申|もう}し{訳|わけ}ございません"], ["repeat the problem", "〜ということでございますね"], ["agree", "おっしゃるとおりでございます"], ["explain", "{弊社|へいしゃ}の{手違|てちが}いでございました"], ["act", "{至急|しきゅう}{手配|てはい}いたします"]])),
    "c2-double-keigo-unit-review": unitCheck(intro(21, "keigo edge cases"), U21_CHECK,
      [tbl("Unit 21 at a glance", ["Topic", "Remember"], [["double keigo", "おっしゃる, not おっしゃられる"], ["させていただく", "only when you ask; no extra さ"], ["insiders", "your boss is humbled to clients"], ["imperial", "{陛下|へいか}, {崩御|ほうぎょ}"], ["shop keigo", "でございます, not になります"], ["funerals", "{御霊前|ごれいぜん} when unsure"], ["the news", "plain except the imperial family"]])]),
  },
);

// ---------------------------------------------------------------- Unit 29
const U29_CHECK: Exercise[] = [
  hear("{冬|ふゆ}になると、こたつで{蜜柑|みかん}を{食|た}べたくなる。", "Listen. What does the speaker want to eat in winter?", ["mandarins", "apples", "grapes", "oysters"], "{蜜柑|みかん}: a hyōgai kanji word."),
  hear("{日暮里|にっぽり}で{乗|の}り{換|か}えた。", "Listen. Where did the speaker change trains?", ["Nippori", "Okachimachi", "Uzumasa", "Jūsō"], "{日暮里|にっぽり}: a station name few can read at first sight."),
  hear("この{薬|くすり}は{頭痛|ずつう}によく{効|き}く。", "Listen. Which きく is this?", ["{効|き}く: to work (medicine)", "{聞|き}く: to ask", "{聴|き}く: to listen", "{利|き}く: to function"], "Medicine {効|き}く."),
  dict("{梅雨|つゆ}の{頃|ころ}、{紫陽花|あじさい}が{咲|さ}く。", ["つゆのころ、あじさいがさく。"], "{梅雨|つゆ}, {紫陽花|あじさい}: jukujikun, read as a whole word."),
  mc("What is a kokuji?", ["A kanji made in Japan", "A kanji outside the jōyō list", "An old character form", "A kanji used only for sound"], "{峠|とうげ}, {畑|はたけ}, {働|はたら}く."),
  mc("{珈琲|こーひー} and {倶楽部|くらぶ} are examples of...", ["ateji: kanji chosen for sound", "jukujikun", "kokuji", "old forms"], "Ateji borrow sound."),
  mc("Why do {米|べい} and {英|えい} appear in {日米|にちべい}, {英仏|えいふつ}?", ["They are short ateji for America and Britain.", "They mean rice and hero.", "They are kokuji.", "They are old forms."], "{米国|べいこく}, {英国|えいこく}."),
  mc("{國|こく} is...", ["the old form of {国|くに}", "a kokuji", "a hyōgai kanji for king", "a jukujikun"], "{旧字体|きゅうじたい}: prewar forms."),
  mc("Where do old character forms still matter most today?", ["in people's names", "in text messages", "in math", "in train timetables"], "Write a name the way its owner writes it."),
  mc("Many Hokkaido names ending in {別|べつ} or {内|ない} come from...", ["Ainu words for river", "Chinese poems", "Okinawan", "Dutch"], "{登別|のぼりべつ}, {稚内|わっかない}."),
  mc("{健康診断|けんこうしんだん}で{身長|しんちょう}を___. Which kanji fits?", ["{測|はか}った", "{計|はか}った", "{量|はか}った", "{図|はか}った"], "{測|はか}る: length and height."),
  pairs("Match the word to its reading.", [["{秋刀魚|さんま}", "さんま"], ["{案山子|かかし}", "かかし"], ["{五月雨|さみだれ}", "さみだれ"], ["{吹雪|ふぶき}", "ふぶき"]], "Jukujikun: read the word, not each kanji."),
  wo(["お{名前|なまえ}は", "どのように", "お{読|よ}みすれば", "よろしいでしょうか。"], "How should I read your name, if I may ask?", "Always ask; never guess a name."),
  tr("I watched a film at the movie theater.", "{映画館|えいがかん}で{映画|えいが}を{観|み}た。", ["えいがかんでえいがをみた。", "{映画館|えいがかん}で{映画|えいが}を{見|み}た。"], "{観|み}る for films and shows; {見|み}る is fine too.", "Write it in Japanese."),
  fb("{旅行中|りょこうちゅう}に{盗難|とうなん}に___。", "{遭|あ}った", ["あった"], "{遭|あ}う: meet with something bad.", "Complete it: I was robbed while traveling."),
  Say("すみません、この{駅名|えきめい}は{何|なん}て{読|よ}むんですか。", "Excuse me, how do you read this station name?", "A question even Japanese people ask."),
  Say("{彼女|かのじょ}は{口|くち}が{堅|かた}いから、{安心|あんしん}して{話|はな}せる。", "She can keep a secret, so you can talk freely.", "{堅|かた}い: firm, reliable."),
  say("{恐|おそ}れ{入|い}りますが、お{名前|なまえ}の{読|よ}み{方|かた}を{教|おし}えていただけますか。", "Asking how to read a guest's name.", "Say it politely in Japanese: \"Could you tell me how to read your name?\""),
];
add(
  { "c2-hyogai-kanji-unit-review": "show you can read kanji beyond the school list: hyōgai kanji, kokuji, ateji and jukujikun, old forms, place and personal names, and kanji that share a reading, by ear, aloud and in writing." },
  {
    "c2-hyogai-kanji": table("Food, plants", tbl("Hyōgai kanji you will see", ["Kanji", "Reading", "Means"], [["{薔薇|ばら}", "ばら", "rose"], ["{林檎|りんご}", "りんご", "apple"], ["{葡萄|ぶどう}", "ぶどう", "grape"], ["{蜜柑|みかん}", "みかん", "mandarin"], ["{牡蠣|かき}", "かき", "oyster"], ["{蜘蛛|くも}", "くも", "spider"], ["{憂鬱|ゆううつ}", "ゆううつ", "gloomy"], ["{躊躇|ためら}う", "ためらう", "hesitate"]], "Newspapers add a reading (ruby) to these.")),
    "c2-kokuji": table("Kanji made", tbl("Kokuji", ["Kanji", "Reading", "Means"], [["{峠|とうげ}", "とうげ", "mountain pass"], ["{畑|はたけ}", "はたけ", "field"], ["{込|こ}む", "こむ", "be crowded"], ["{働|はたら}く", "はたらく, ドウ", "work"], ["{腺|せん}", "セン", "gland"], ["{鰯|いわし}", "いわし", "sardine"], ["{鱈|たら}", "たら", "cod"]])),
    "c2-ateji-jukujikun": table("Jukujikun", tbl("Two ways to break the rules", ["Type", "Example", "How"], [["jukujikun", "{梅雨|つゆ}, {紫陽花|あじさい}, {時雨|しぐれ}", "meaning kept, the word read whole"], ["ateji", "{珈琲|こーひー}, {倶楽部|くらぶ}, {出鱈目|でたらめ}", "kanji chosen for sound"], ["short ateji", "{米|べい}, {英|えい}, {仏|ふつ}", "country names in news"], ["creative ruby", "{本気|まじ}, {運命|さだめ}", "lyrics and manga"]])),
    "c2-kyujitai": table("The postwar", tbl("Old and new forms", ["Old", "New"], [["{國|こく}", "{国|こく}"], ["{學|がく}", "{学|がく}"], ["{會|かい}", "{会|かい}"], ["{戰|せん}", "{戦|せん}"], ["{圖|ず}", "{図|ず}"], ["{邊|へん}", "{辺|へん}"], ["{齋|さい}", "{斎|さい}"]], "Learn the parts that changed and many old forms become readable.")),
    "c2-practice-kanji-beyond-1": table("An izakaya menu", tbl("Menu kanji", ["Kanji", "Reading", "Means"], [["{鰹|かつお}", "かつお", "bonito"], ["{烏賊|いか}", "いか", "squid"], ["{蛸|たこ}", "たこ", "octopus"], ["{茄子|なす}", "なす", "eggplant"], ["{山葵|わさび}", "わさび", "wasabi"], ["{海老|えび}", "えび", "prawn"], ["{胡瓜|きゅうり}", "きゅうり", "cucumber"]])),
    "c2-place-names": table("Station names", tbl("Hard place names", ["Name", "Reading", "Why"], [["{御徒町|おかちまち}", "おかちまち", "old meaning"], ["{日暮里|にっぽり}", "にっぽり", "chosen for luck"], ["{放出|はなてん}", "はなてん", "sound change"], ["{和泉|いずみ}", "いずみ", "silent {和|わ}"], ["{登別|のぼりべつ}", "のぼりべつ", "Ainu: river"], ["{稚内|わっかない}", "わっかない", "Ainu: river"]])),
    "c2-personal-names": table("Surnames", tbl("Names", ["Name", "Reading", "Note"], [["{小鳥遊|たかなし}", "たかなし", "wordplay"], ["{四月一日|わたぬき}", "わたぬき", "custom of the day"], ["{東海林|しょうじ}", "しょうじ", "often misread"], ["{服部|はっとり}", "はっとり", "from weaving"], ["{陽翔|はると}", "はると", "a popular boy's name"]], "From 2025 the reading of a name is recorded in the family register.")),
    "c2-kanji-variant-meaning": table("One word, several", tbl("Same reading, different kanji", ["Reading", "Kanji", "Use"], [["あう", "{会|あ}う / {合|あ}う / {遭|あ}う", "meet / fit / meet with trouble"], ["きく", "{聞|き}く / {聴|き}く / {効|き}く / {利|き}く", "ask, hear / listen / work / function"], ["みる", "{見|み}る / {観|み}る / {診|み}る / {看|み}る", "see / watch / examine / care for"], ["はかる", "{計|はか}る / {測|はか}る / {量|はか}る / {図|はか}る", "time / length / weight / plan"], ["かたい", "{硬|かた}い / {固|かた}い / {堅|かた}い", "stiff / firm / reliable"]])),
    "c2-practice-kanji-beyond": table("At reception", tbl("Kanji detective tips", ["Problem", "What to do"], [["an unknown name", "ask: お{読|よ}みすればよろしいでしょうか"], ["an old form in a name", "copy it exactly"], ["a station name", "look for the ruby or ask"], ["two kanji for one word", "think of the meaning"]])),
    "c2-hyogai-kanji-unit-review": unitCheck(intro(29, "kanji beyond the school list"), U29_CHECK,
      [tbl("Unit 29 at a glance", ["Topic", "Examples"], [["hyōgai kanji", "{薔薇|ばら}, {蜜柑|みかん}"], ["kokuji", "{峠|とうげ}, {畑|はたけ}, {働|はたら}く"], ["jukujikun", "{梅雨|つゆ}, {紫陽花|あじさい}"], ["ateji", "{珈琲|こーひー}, {米|べい}"], ["old forms", "{國|こく}, {學|がく}"], ["names", "{日暮里|にっぽり}, {小鳥遊|たかなし}"], ["same reading", "{会|あ}う, {合|あ}う, {遭|あ}う"]])]),
  },
);
