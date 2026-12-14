// Synced from cheneygross-afk/lengo:src/lib/lessons/ja/fixes/kana.ts by scripts/sync-content.mjs -- edit it there, not here.
// Kana module (Hiragana and Katakana): unit audit fixes, 2026-12-01.
// Each lesson gets a table of its characters, two heard items (pick the
// kana you heard, with a one-kana twin among the options) and two items to
// read aloud, using only kana taught so far. The module ends with a check.
import type { Exercise, Lesson } from "../../types";
import { addItems, fix, hear, say, table, tbl, mc, pairs, wo, fb } from "../patch";

const Q = "Listen. Which word did you hear?";
const h = (audio: string, others: string[], why: string, at = 0): Exercise => {
  const options = [...others];
  options.splice(at, 0, audio);
  return hear(audio, Q, options, why, at);
};
const r = (kana: string, romaji: string, meaning: string): Exercise => say(kana, `${kana} is read ${romaji}${meaning ? `: "${meaning}"` : ""}.`, `Read it aloud: ${kana}`);

export const KANA_GOALS: Record<string, string> = {
  "how-hiragana-works": "explain what hiragana, katakana, kanji and romaji are each for, and why you learn to read kana rather than romaji.",
  "vowel-drill": "read あ い う え お on sight, at speed, in short words.",
  "vowels-through-n-drill-1": "read the vowels and the K, S, T and N rows on sight, in mixed order.",
  "vowels-through-n-drill-2": "read words built from the vowels and the K, S, T and N rows without stopping to think.",
  "hiragana-base-drill-1": "read all 46 base hiragana in mixed order, including the irregular し, ち, つ and ふ.",
  "hiragana-base-drill-2": "read whole everyday words and greetings written in base hiragana.",
  "hiragana-mastery-drill-1": "read voiced sounds, combination sounds and the small っ in real words.",
  "hiragana-mastery-drill-2": "tell apart words that differ only by a long vowel, a small ゃ ゅ ょ or a small っ.",
  "katakana-drill-1": "read the katakana base rows on sight, including the look-alikes シ and ツ, ソ and ン.",
  "katakana-drill-2": "read katakana loanwords with voiced and combination sounds.",
  "kana-check": "show you can read, hear and say hiragana and katakana: base characters, voiced and combination sounds, long vowels, the small っ and loanwords.",
};

export const KANA_FIXES: Record<string, (l: Lesson) => Lesson> = {
  "how-hiragana-works": fix(
    table("A phonetic alphabet", tbl("Japanese writing at a glance", ["Script", "Used for", "Example"], [["hiragana", "native words, grammar endings, particles", "ひらがな, です, は"], ["katakana", "loanwords, foreign names, emphasis", "カタカナ, コーヒー"], ["kanji", "meaning: most nouns and verb stems", "{日本|にほん}, {食|た}べる"], ["romaji", "a learner's aid only", "hiragana, desu"]])),
  ),
  "hiragana-vowels": fix(
    table("あ い う え お", tbl("The five vowels", ["Kana", "Romaji", "Sounds like"], [["あ", "a", "father"], ["い", "i", "see, but short"], ["う", "u", "a clipped oo, lips not rounded"], ["え", "e", "bed"], ["お", "o", "more, with no w at the end"]])),
    addItems(h("あい", ["いえ", "うえ", "あお"], "あい (ai): love. Two vowels, each said clearly."), h("いえ", ["いい", "えい", "うえ"], "いえ (ie): house. い then え.", 2), r("あお", "ao", "blue"), r("うえ", "ue", "above")),
  ),
  "vowel-drill": addItems(h("おい", ["あい", "うい", "えい"], "おい (oi): \"hey!\" お then い.", 1), r("いいえ", "iie", "no")),
  "hiragana-k-s-rows-1": fix(
    table("K row", tbl("The K row", ["Kana", "Romaji", "Word"], [["か", "ka", "かき (kaki): persimmon"], ["き", "ki", "あき (aki): fall"], ["く", "ku", "きく (kiku): listen"], ["け", "ke", "いけ (ike): pond"], ["こ", "ko", "ここ (koko): here"]])),
    addItems(h("かく", ["かき", "こく", "きく"], "かく (kaku): write. か then く.", 3), h("いけ", ["いき", "えけ", "いこ"], "いけ (ike): pond. い then け."), r("かお", "kao", "face"), r("あき", "aki", "fall (the season)")),
  ),
  "hiragana-k-s-rows-2": fix(
    table("S row", tbl("The S row", ["Kana", "Romaji", "Note"], [["さ", "sa", "regular"], ["し", "shi", "not si: the first irregular one"], ["す", "su", "the u is often almost silent: sushi"], ["せ", "se", "regular"], ["そ", "so", "regular"]])),
    addItems(h("すし", ["すせ", "しす", "そし"], "すし (sushi). す then し (shi)."), h("あさ", ["あし", "あそ", "おさ"], "あさ (asa): morning.", 2), r("せかい", "sekai", "world"), r("すいか", "suika", "watermelon")),
  ),
  "hiragana-t-n-rows-1": fix(
    table("T row", tbl("The T row", ["Kana", "Romaji", "Note"], [["た", "ta", "regular"], ["ち", "chi", "not ti, like し = shi"], ["つ", "tsu", "not tu: ts as in cats"], ["て", "te", "regular"], ["と", "to", "regular"]])),
    addItems(h("つき", ["つけ", "ちき", "すき"], "つき (tsuki): moon. つ is tsu.", 1), h("とけい", ["とかい", "たけい", "とけえ"], "とけい (tokei): clock."), r("くつ", "kutsu", "shoes"), r("ちかてつ", "chikatetsu", "subway")),
  ),
  "hiragana-t-n-rows-2": fix(
    table("N row", tbl("The N row", ["Kana", "Romaji", "Word"], [["な", "na", "なつ (natsu): summer"], ["に", "ni", "にく (niku): meat"], ["ぬ", "nu", "いぬ (inu): dog"], ["ね", "ne", "ねこ (neko): cat"], ["の", "no", "のこす (nokosu): leave behind"]])),
    addItems(h("ねこ", ["ねく", "にこ", "のこ"], "ねこ (neko): cat. ね then こ.", 2), h("いぬ", ["いの", "いな", "えぬ"], "いぬ (inu): dog."), r("なつ", "natsu", "summer"), r("さかな", "sakana", "fish")),
  ),
  "vowels-through-n-drill-1": addItems(h("たこ", ["たけ", "とこ", "たく"], "たこ (tako): octopus. た then こ."), r("おかね", "okane", "money")),
  "vowels-through-n-drill-2": addItems(h("なし", ["なす", "にし", "のし"], "なし (nashi): Asian pear. な then し.", 1), r("ちいさい", "chiisai", "small")),
  "hiragana-h-m-rows-1": fix(
    table("H row", tbl("The H row", ["Kana", "Romaji", "Note"], [["は", "ha", "read wa when it is the topic particle"], ["ひ", "hi", "regular"], ["ふ", "fu", "a soft f made with both lips, not hu"], ["へ", "he", "read e when it is the direction particle"], ["ほ", "ho", "regular"]])),
    addItems(h("はな", ["はね", "ほな", "はの"], "はな (hana): flower."), h("ふね", ["ふな", "ひね", "ふの"], "ふね (fune): boat. ふ is fu.", 2), r("ほし", "hoshi", "star"), r("ひと", "hito", "person")),
  ),
  "hiragana-h-m-rows-2": fix(
    table("M row", tbl("The M row", ["Kana", "Romaji", "Word"], [["ま", "ma", "まち (machi): town"], ["み", "mi", "みみ (mimi): ear"], ["む", "mu", "むし (mushi): insect"], ["め", "me", "あめ (ame): rain"], ["も", "mo", "もも (momo): peach"]])),
    addItems(h("あめ", ["あま", "あみ", "あも"], "あめ (ame): rain. め, not ま or み.", 1), h("むし", ["むす", "みし", "もし"], "むし (mushi): insect."), r("みみ", "mimi", "ear"), r("もも", "momo", "peach")),
  ),
  "hiragana-y-r-w-rows-1": fix(
    table("Y row", tbl("The Y and R rows", ["Kana", "Romaji", "Note"], [["や ゆ よ", "ya yu yo", "only three: yi and ye are not used"], ["ら り る れ ろ", "ra ri ru re ro", "a quick tap of the tongue, between English r, l and d"]])),
    addItems(h("よる", ["よろ", "ゆる", "やる"], "よる (yoru): night."), h("さくら", ["さくろ", "さくれ", "さこら"], "さくら (sakura): cherry blossom.", 2), r("ゆき", "yuki", "snow"), r("くるま", "kuruma", "car")),
  ),
  "hiragana-y-r-w-rows-2": fix(
    table("W row and ん", tbl("The last three", ["Kana", "Romaji", "Note"], [["わ", "wa", "regular"], ["を", "o", "said like お; only used as the object particle"], ["ん", "n", "the only kana with no vowel; it is a full beat of its own"]])),
    addItems(h("ほん", ["ほな", "ほの", "はん"], "ほん (hon): book. ん ends the word."), h("わたし", ["わたす", "われし", "わたさ"], "わたし (watashi): I, me.", 1), r("にほん", "nihon", "Japan"), r("みかん", "mikan", "mandarin orange")),
  ),
  "hiragana-base-drill-1": addItems(h("すみません", ["すみまえん", "すまません", "すみませ"], "すみません (sumimasen): excuse me, sorry. Five beats: su-mi-ma-se-n."), r("さようなら", "sayounara", "goodbye")),
  "hiragana-base-drill-2": addItems(h("おはよう", ["おはやう", "おひよう", "おほよう"], "おはよう (ohayou): good morning, to friends.", 2), r("おやすみ", "oyasumi", "good night")),
  "hiragana-voiced-and-combination-sounds-1": fix(
    table("Dakuten", tbl("Voiced sounds and P sounds", ["Base row", "With ゛", "With ゜"], [["か き く け こ", "が ぎ ぐ げ ご (ga gi gu ge go)", ""], ["さ し す せ そ", "ざ じ ず ぜ ぞ (za ji zu ze zo)", ""], ["た ち つ て と", "だ ぢ づ で ど (da ji zu de do)", ""], ["は ひ ふ へ ほ", "ば び ぶ べ ぼ (ba bi bu be bo)", "ぱ ぴ ぷ ぺ ぽ (pa pi pu pe po)"]], "ぢ and づ sound like じ and ず and are rare.")),
    addItems(h("かぎ", ["かき", "がき", "かけ"], "かぎ (kagi): key. The ゛ on ぎ makes it voiced: kagi, not kaki (persimmon).", 1), h("ぶた", ["ふた", "ぷた", "ぶだ"], "ぶた (buta): pig. ぶ has ゛: bu. ふた (futa) is a lid."), r("ありがとう", "arigatou", "thank you"), r("でんわ", "denwa", "phone")),
  ),
  "hiragana-voiced-and-combination-sounds-2": fix(
    table("Long vowels", tbl("Small kana and long vowels", ["Spelling", "Romaji", "What changes"], [["き + small ゃ ゅ ょ", "kya kyu kyo", "one beat, not two: きゃ (kya) vs きや (ki-ya)"], ["しゃ しゅ しょ", "sha shu sho", "same rule with し, ち, に, ひ, み, り and the voiced rows"], ["small っ", "kitte", "a held pause before the next consonant: きって (kitte) vs きて (kite)"], ["おう, えい", "ou, ei", "usually a long o and a long e: きょう (kyou), せんせい (sensei)"], ["ああ, いい, うう", "aa, ii, uu", "the vowel held for two beats: おばあさん (obaasan)"]])),
    addItems(h("きって", ["きて", "きいて", "きっと"], "きって (kitte): stamp. The small っ is a short held pause; きて (kite) has none."), h("おばあさん", ["おばさん", "おばあさ", "おぼあさん"], "おばあさん (obaasan): grandmother, with a long aa. おばさん (obasan) is aunt.", 2), r("きょう", "kyou", "today"), r("がっこう", "gakkou", "school")),
  ),
  "hiragana-mastery-drill-1": addItems(h("びょういん", ["びよういん", "ぴょういん", "びょうい"], "びょういん (byouin): hospital. With a full-size よ, びよういん (biyouin) is a hair salon."), r("ちょっと", "chotto", "a little")),
  "hiragana-mastery-drill-2": addItems(h("じゆう", ["じゅう", "しゅう", "じゆ"], "じゆう (jiyuu): freedom, three beats. じゅう (juu), ten, is two.", 0), r("りょこう", "ryokou", "trip")),
  "katakana-the-complete-syllabary-1": fix(
    table("Vowels and K", tbl("Katakana: vowels and the K, S, T, N rows", ["Hiragana", "Katakana", "Romaji"], [["あ い う え お", "ア イ ウ エ オ", "a i u e o"], ["か き く け こ", "カ キ ク ケ コ", "ka ki ku ke ko"], ["さ し す せ そ", "サ シ ス セ ソ", "sa shi su se so"], ["た ち つ て と", "タ チ ツ テ ト", "ta chi tsu te to"], ["な に ぬ ね の", "ナ ニ ヌ ネ ノ", "na ni nu ne no"]], "Look-alikes: シ (shi) has strokes that rise from the left; ツ (tsu) falls from the top. ソ (so) and ン (n) work the same way.")),
    addItems(h("ネクタイ", ["ネコタイ", "ナクタイ", "ネクテイ"], "ネクタイ (nekutai): necktie.", 1), h("テニス", ["テネス", "タニス", "テニシ"], "テニス (tenisu): tennis. ス, not シ."), r("カタカナ", "katakana", ""), r("テキスト", "tekisuto", "textbook")),
  ),
  "katakana-the-complete-syllabary-2": fix(
    table("H, M, Y, R, W", tbl("Katakana: the rest", ["Hiragana", "Katakana", "Romaji"], [["は ひ ふ へ ほ", "ハ ヒ フ ヘ ホ", "ha hi fu he ho"], ["ま み む め も", "マ ミ ム メ モ", "ma mi mu me mo"], ["や ゆ よ", "ヤ ユ ヨ", "ya yu yo"], ["ら り る れ ろ", "ラ リ ル レ ロ", "ra ri ru re ro"], ["わ を ん", "ワ ヲ ン", "wa o n"], ["が, ぱ, きゃ, っ", "ガ, パ, キャ, ッ", "the same marks and small kana as hiragana"]])),
    addItems(h("ホテル", ["ホテロ", "ハテル", "ホタル"], "ホテル (hoteru): hotel. ホタル (hotaru) is a firefly.", 2), h("パン", ["バン", "ハン", "パソ"], "パン (pan): bread. ゜ makes it pa, and ン (n) is not ソ (so)."), r("メロン", "meron", "melon"), r("テレビ", "terebi", "TV")),
  ),
  "katakana-drill-1": addItems(h("シャツ", ["シャシ", "ツャツ", "シヤツ"], "シャツ (shatsu): shirt. シャ (sha) then ツ (tsu)."), r("カメラ", "kamera", "camera")),
  "katakana-drill-2": addItems(h("ピアノ", ["ピアナ", "ビアノ", "ピヤノ"], "ピアノ (piano). ピ with ゜ is pi; ビ with ゛ is bi.", 1), r("ラジオ", "rajio", "radio")),
  "katakana-in-practice-1": fix(
    table("The long-vowel mark", tbl("Katakana for loanwords", ["Spelling", "Romaji", "Example"], [["ー", "doubles the vowel before it", "コーヒー (koohii): coffee"], ["ティ, ディ", "ti, di", "パーティー (paatii): party"], ["ファ, フィ, フェ, フォ", "fa, fi, fe, fo", "ファイル (fairu): file"], ["ウィ, ウェ, ウォ", "wi, we, wo", "ウェブ (webu): web"], ["ヴァ, ヴィ", "va, vi (often said ba, bi)", "ヴァイオリン: violin"]])),
    addItems(h("コーヒー", ["コヒー", "コーヒ", "コオヒー"], "コーヒー (koohii): coffee, with two long vowels."), h("スーパー", ["スパー", "スーパ", "スウパー"], "スーパー (suupaa): supermarket. Both vowels are long.", 1), r("パーティー", "paatii", "party"), r("フォーク", "fooku", "fork")),
  ),
  "katakana-in-practice-2": fix(
    table("Reading practice", tbl("Which script?", ["Word", "Script", "Why"], [["すし, がっこう", "hiragana", "native Japanese words"], ["カメラ, レストラン", "katakana", "loanwords"], ["アメリカ, ロンドン", "katakana", "foreign place names"], ["{日本|にほん}, {学校|がっこう}", "kanji", "you will meet these next, with the kana reading shown above them"]])),
    addItems(h("アメリカ", ["アメリコ", "アミリカ", "アメルカ"], "アメリカ (amerika): America.", 3), h("チョコレート", ["チョコレト", "ショコレート", "チョコレーテ"], "チョコレート (chokoreeto): chocolate. チョ is cho; the ー makes the re long."), r("インターネット", "intaanetto", "internet"), r("レストラン", "resutoran", "restaurant")),
  ),
};

const CHECK: Exercise[] = [
  h("さかな", ["さかに", "さがな", "さかの"], "さかな (sakana): fish. か has no ゛.", 2),
  h("がっこう", ["がこう", "がっこ", "かっこう"], "がっこう (gakkou): school: が, a small っ, then a long こう."),
  h("しゃしん", ["しやしん", "ちゃしん", "しゃし"], "しゃしん (shashin): photo. しゃ is one beat.", 1),
  h("タクシー", ["タクシ", "タクツー", "ダクシー"], "タクシー (takushii): taxi. シ is shi; the ー makes it long.", 3),
  mc("Which is read tsu?", ["つ", "す", "ち", "し"], "つ is tsu: the T row's irregular member, like ち (chi)."),
  mc("Which is read shi in katakana?", ["シ", "ツ", "ソ", "ン"], "シ is shi: its strokes rise from the left. ツ is tsu, ソ is so, ン is n."),
  mc("How is を pronounced?", ["o, like お", "wo, as spelled", "wa, like わ", "It's silent"], "を sounds like お. It is only used as the object particle."),
  mc("Which word means \"key\"?", ["かぎ", "かき", "がき", "かけ"], "かぎ (kagi) has ゛ on ぎ. かき (kaki) is a persimmon."),
  mc("What does the small っ in きって do?", ["Holds a short pause before t", "Makes the i long", "Makes the word katakana", "Nothing; it is silent decoration"], "きって (kitte): a held pause before the t. きて (kite) has none."),
  mc("Which spelling is the hospital?", ["びょういん", "びよういん", "ぴょういん", "びょうい"], "びょういん (byouin). With a full-size よ, びよういん (biyouin) is a hair salon."),
  mc("Which word is written in the right script?", ["コーヒー", "こーひー", "コウヒイ", "こうひい"], "Loanwords use katakana, and katakana marks a long vowel with ー."),
  pairs("Match each word to its reading.", [["ねこ", "neko"], ["テレビ", "terebi"], ["きょう", "kyou"], ["ホテル", "hoteru"]], "ね = ne, テ = te, きょ = kyo, ホ = ho."),
  wo(["さ", "く", "ら"], "Spell さくら (sakura, \"cherry blossom\").", "さ, く, ら: sa-ku-ra.", "Arrange the tiles to spell sakura."),
  fb("ありがとう is read ___.", "arigatou", ["arigato", "arigatō"], "あ-り-が-と-う: が has ゛, so ga.", "Give the romaji reading."),
  fb("パーティー is read ___.", "paatii", ["paati", "pātī", "party"], "パ has ゜ (pa), ー makes it long, and ティ is ti.", "Give the romaji reading."),
  r("おばあさん", "obaasan", "grandmother"),
  r("ちかてつ", "chikatetsu", "subway"),
  r("インターネット", "intaanetto", "internet"),
];

/** The module's check: new items across every kana lesson. */
export const KANA_CHECK: Lesson = {
  slug: "kana-check",
  level: "JA-Alphabets",
  number: 26,
  title: "Kana Check",
  summary: "Show you can read, hear and say hiragana and katakana before the Beginner course.",
  duration: "10 min",
  sections: [
    {
      heading: "The kana in one page",
      body: ["Eighteen new questions on the whole module: base hiragana and katakana, voiced and combination sounds, long vowels, the small っ and loanwords. Four are heard and three are read aloud."],
      tables: [tbl("Kana at a glance", ["To", "Remember"], [["read the irregular ones", "し shi, ち chi, つ tsu, ふ fu, ん n"], ["read the particles", "は = wa, へ = e, を = o"], ["voice a sound", "゛: か → が; ゜: は → ぱ"], ["make one beat", "small ゃ ゅ ょ: きゃ (kya)"], ["hold a pause", "small っ: きって (kitte)"], ["make a long vowel", "hiragana doubles it (おばあさん); katakana uses ー (コーヒー)"], ["tell look-alikes apart", "シ shi / ツ tsu, ソ so / ン n"]])],
    },
  ],
  exercises: CHECK,
};
