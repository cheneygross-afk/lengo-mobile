// Synced from cheneygross-afk/lengo:src/lib/lessons/ja/fixes/a1.ts by scripts/sync-content.mjs -- edit it there, not here.
// Beginner (A1): unit audit fixes (Ricardo's rubric), 2026-12-01.
// Per unit: a table in each teaching lesson, heard and said items where a
// lesson was short, hand-written goals where the summary didn't read as
// one, and a hand-written unit check in place of the generated review quiz.
import type { Exercise, Lesson } from "../../types";
import { addItems, fix, swap, hear, say, table, tbl, mc, pairs, wo, unitCheck, dict } from "../patch";
import { tr, fb } from "../patch";

const byEn = (t: string) => (e: Exercise) => ((e as { en?: string }).en ?? "").includes(t);
const Say = (ja: string, en: string, why: string) => say(ja, why, `Say it in Japanese: "${en}"`);

export const A1_GOALS: Record<string, string> = {
  "a1-greetings-1-unit-review": "show you can greet, introduce yourself, ask and answer です questions with か, も and の, and count to ten, by ear, aloud and in writing.",
  "a1-kore-sore-are-unit-review": "show you can point at things and places, ask what, who, where, when and how much, use ね and よ, and buy something with prices up to 10,000s, by ear, aloud and in writing.",
  "a1-telling-time-2": "add minutes with 分 (read ふん or ぷん), half past with 半, a.m. and p.m. with 午前 and 午後, and \"around\" with ごろ.",
  "a1-telling-time-1-unit-review": "show you can tell the time, give days, dates and years, say from and until, and say how long and how often, by ear, aloud and in writing.",
  "a1-daily-routine": "talk about your day with 起きます, 寝ます, 働きます and 勉強します, and say how often with いつも, よく, ときどき, あまり and 全然.",
  "a1-masu-verbs-1-unit-review": "show you can say what you do, did and didn't do, where, when, how and with whom, by ear, aloud and in writing.",
  "a1-i-adjectives-1-unit-review": "show you can describe people, places, food and weather with い- and な-adjectives, now and in the past, and ask for opinions, by ear, aloud and in writing.",
  "a1-arimasu-imasu-1-unit-review": "show you can say what is where, find places in town, and count people and things with the right counter, by ear, aloud and in writing.",
  "a1-family-1-unit-review": "show you can talk about your family and others', say what you like, are good at and want, and invite and plan with friends, by ear, aloud and in writing.",
  "a1-te-wa-ikenai": "say what is not allowed with てはいけません, read rule signs like 撮影禁止, and turn down a request softly instead of quoting the rule.",
  "a1-te-form-1-unit-review": "show you can make the て-form of any verb, ask people to do things, say what is happening, give and follow directions, and ask permission, by ear, aloud and in writing.",
  "a1-comparisons-1-unit-review": "show you can compare things, give reasons and contrasts, say what has changed, and use the ない, dictionary and た forms, by ear, aloud and in writing.",
  "a1-practice-particles-unit-review": "show you can use the whole Beginner level: particles, verb forms, adjectives and everyday phrases, and handle N5-style vocabulary, grammar, reading and listening, by ear, aloud and in writing.",
};

// ---------------------------------------------------------------- Unit 1
const U01_CHECK: Exercise[] = [
  hear("こんばんは。{山田|やまだ}さん、お{元気|げんき}ですか。", "Listen. When is this said?", ["In the evening, to someone not seen for a while", "In the morning, to a colleague seen yesterday", "At bedtime, to a family member", "When leaving a shop"], "こんばんは is the evening hello; お{元気|げんき}ですか is for someone you haven't seen for a while."),
  hear("{私|わたし}は{学生|がくせい}じゃありません。{会社員|かいしゃいん}です。", "Listen. What does the speaker say?", ["I'm not a student. I'm an office worker.", "I'm a student. I'm not an office worker.", "I'm a student and an office worker.", "Are you a student or an office worker?"], "じゃありません comes first, then the truth with です."),
  hear("{田中|たなか}さんも{先生|せんせい}ですか。", "Listen. What is being asked?", ["Is Mr. Tanaka a teacher too?", "Is Mr. Tanaka a teacher?", "Is Mr. Tanaka not a teacher?", "Whose teacher is Mr. Tanaka?"], "も = too; か makes it a question."),
  dict("{私|わたし}の{名前|なまえ}はブラウンです。", ["わたしのなまえはブラウンです。"], "{私|わたし}の{名前|なまえ} = my name; は marks the topic."),
  mc("It's 8 a.m. What do you say to your teacher?", ["{先生|せんせい}、おはようございます。", "{先生|せんせい}、こんばんは。", "{先生|せんせい}さん、おはよう。", "{先生|せんせい}、おやすみなさい。"], "Morning: おはようございます, the polite form for a teacher. {先生|せんせい} takes no さん."),
  mc("A friend gives you a pen. What do you say?", ["ありがとう。", "いただきます。", "はじめまして。", "ごちそうさまでした。"], "ありがとう alone is for friends."),
  mc("Which self-introduction is right?", ["はじめまして。スミスです。よろしくお{願|ねが}いします。", "はじめまして。スミスさんです。よろしくお{願|ねが}いします。", "よろしくお{願|ねが}いします。スミスです。はじめまして。", "スミスです。はじめまして。ありがとう。"], "Three steps, in order, and never さん on your own name."),
  mc("How do you say \"I'm Canadian\"?", ["カナダ{人|じん}です。", "カナダです。", "カナダさんです。", "カナダの{人|ひと}じゃありません。"], "Country + {人|じん} for nationality; カナダです would mean \"I'm Canada\"."),
  mc("\"Are you a student, Ms. Abe?\" — \"No, that's not right.\" Which answer fits?", ["いいえ、ちがいます。", "はい、そうです。", "いいえ、そうです。", "はい、ちがいます。"], "いいえ、ちがいます: no, that's wrong."),
  mc("Which says \"It's the teacher's book\"?", ["{先生|せんせい}の{本|ほん}です。", "{本|ほん}の{先生|せんせい}です。", "{先生|せんせい}は{本|ほん}です。", "{先生|せんせい}も{本|ほん}です。"], "Owner + の + thing."),
  mc("How do you read 4 in a phone number?", ["よん", "し", "なな", "きゅう"], "4 is usually よん; し is avoided in most counting."),
  pairs("Match each phrase to when you say it.", [["いただきます", "before eating"], ["ごちそうさまでした", "after eating"], ["おやすみなさい", "going to bed"], ["すみません", "calling a waiter"]], "Set phrases for set moments."),
  wo(["{鈴木|すずき}さん", "も", "{日本人|にほんじん}", "です"], "Ms. Suzuki is Japanese too.", "も replaces は: {鈴木|すずき}さんも{日本人|にほんじん}です。"),
  tr("I'm not a doctor either.", "{私|わたし}も{医者|いしゃ}じゃありません。", ["{医者|いしゃ}じゃありません。", "{私|わたし}も{医者|いしゃ}ではありません。"], "も with a negative: not ... either.", "Translate into Japanese."),
  fb("{山田|やまだ}さんは{会社員|かいしゃいん}です___。", "か", [], "か turns a statement into a question.", "Complete the question: \"Is Mr. Yamada an office worker?\""),
  Say("はじめまして。{田中|たなか}です。どうぞよろしくお{願|ねが}いします。", "Nice to meet you. I'm Tanaka. Very pleased to meet you.", "The three-step introduction, with どうぞ for extra politeness."),
  Say("いいえ、{学生|がくせい}じゃありません。{教師|きょうし}です。", "No, I'm not a student. I'm a teacher.", "About your own job, {教師|きょうし}, not {先生|せんせい}."),
  say("{私|わたし}の{友|とも}だちも{日本語|にほんご}の{学生|がくせい}です。", "My friend is a Japanese student too: の links nouns, も means too.", "Read it aloud: {私|わたし}の{友|とも}だちも{日本語|にほんご}の{学生|がくせい}です。"),
];

// ---------------------------------------------------------------- Unit 2
const U02_CHECK: Exercise[] = [
  hear("すみません、トイレはどこですか。", "Listen. What is being asked?", ["Where is the toilet?", "Is this the toilet?", "Is the toilet over there?", "Which one is the toilet?"], "どこ = where; it sits after は, in the answer slot."),
  hear("その{傘|かさ}は{山田|やまだ}さんのですか。", "Listen. What is being asked?", ["Is that umbrella, the one by you, Ms. Yamada's?", "Is this umbrella here Ms. Yamada's?", "Which umbrella is Ms. Yamada's?", "Is that umbrella over there Ms. Yamada's?"], "その = that, near the listener; この is near me, あの far from both."),
  hear("{全部|ぜんぶ}で{三千八百円|さんぜんはっぴゃくえん}です。", "Listen. What's the total?", ["3,800 yen", "8,300 yen", "3,600 yen", "38,000 yen"], "さんぜん = 3,000, はっぴゃく = 800."),
  dict("あの{人|ひと}はだれですか。", ["あのひとはだれですか。"], "あの + noun; だれ = who. {人|ひと} alone is read ひと."),
  mc("Your friend holds up a pen and asks これは{何|なん}ですか. What do you answer?", ["それはペンです。", "これはペンです。", "あれはペンです。", "どれはペンです。"], "The pen is near your friend, so from your side it's それ."),
  mc("Which means \"this book\"?", ["この{本|ほん}", "これ{本|ほん}", "これの{本|ほん}", "こ{本|ほん}"], "これ stands alone; この always takes a noun."),
  mc("At a hotel, you ask politely where the restroom is. Which is best?", ["お{手洗|てあら}いはどちらですか。", "お{手洗|てあら}いはどれですか。", "どこはお{手洗|てあら}いですか。", "お{手洗|てあら}いはだれですか。"], "どちら is the polite どこ; the question word goes after は."),
  mc("How do you read 300?", ["さんびゃく", "さんひゃく", "さんぴゃく", "みっつひゃく"], "After ん, ひゃく becomes びゃく."),
  mc("How do you say 20,000?", ["{二万|にまん}", "{二千|にせん}", "{二十千|にじゅうせん}", "{二百|にひゃく}"], "Japanese counts big numbers in {万|まん} (10,000): 2 × {万|まん}."),
  mc("You tell a visitor something they don't know: \"That's the station over there.\" Which fits?", ["あれは{駅|えき}ですよ。", "あれは{駅|えき}ですね。", "これは{駅|えき}ですよ。", "あれは{駅|えき}ですか。"], "よ gives new information; ね assumes they know already; あれ is far from both of you."),
  mc("What does どこの{車|くるま}ですか ask?", ["What country or company is the car from?", "Where is the car?", "Whose car is it?", "When is the car coming?"], "どこの + noun asks where it comes from."),
  pairs("Match each question word to its meaning.", [["だれ", "who"], ["いつ", "when"], ["いくら", "how much"], ["どれ", "which one"]], "Each one sits in the answer slot, after は."),
  wo(["コーヒー", "と", "ケーキ", "を", "ください"], "A coffee and a cake, please.", "と joins the two things; を + ください asks for them."),
  tr("Which umbrella is Mr. Tanaka's?", "{田中|たなか}さんの{傘|かさ}はどれですか。", ["{田中|たなか}さんの{傘|かさ}はどれですか", "{田中|たなか}さんのはどれですか。"], "The question word どれ goes after は, never before it.", "Translate into Japanese."),
  fb("すみません、{水|みず}は___か。", "あります", ["ありますか"], "〜はありますか asks if a shop has something.", "Complete the question: \"Excuse me, do you have water?\""),
  Say("このかばんはいくらですか。", "How much is this bag?", "この + noun, then いくら in the answer slot."),
  Say("すみません、{駅|えき}はどこですか。", "Excuse me, where is the station?", "すみません gets attention; どこ asks where."),
  say("{全部|ぜんぶ}で{一万二千円|いちまんにせんえん}です。", "12,000 yen altogether: いちまん needs its いち.", "Read it aloud: {全部|ぜんぶ}で{一万二千円|いちまんにせんえん}です。"),
];

// ---------------------------------------------------------------- Unit 3
const U03_CHECK: Exercise[] = [
  hear("{今|いま}、{四時|よじ}{十分|じゅっぷん}です。", "Listen. What time is it?", ["4:10", "7:10", "4:20", "10:04"], "よじ = 4 o'clock; じゅっぷん = 10 minutes."),
  hear("{会議|かいぎ}は{木曜日|もくようび}の{午後|ごご}です。", "Listen. When is the meeting?", ["Thursday afternoon", "Friday afternoon", "Thursday morning", "Wednesday afternoon"], "もく = wood, Thursday; {午後|ごご} = p.m."),
  hear("{誕生日|たんじょうび}は{七月|しちがつ}{八日|ようか}です。", "Listen. When is the birthday?", ["July 8th", "April 8th", "July 4th", "August 7th"], "しちがつ = July; ようか = the 8th."),
  dict("{銀行|ぎんこう}は{三時|さんじ}までです。", ["ぎんこうはさんじまでです。"], "まで comes after the time: until three."),
  mc("How do you read {九時|くじ}?", ["くじ", "きゅうじ", "ここのじ", "くうじ"], "Nine o'clock is always くじ."),
  mc("Which is \"two months\", a length of time?", ["{二|に}か{月|げつ}", "{二月|にがつ}", "{二日|ふつか}", "{二回|にかい}"], "{二月|にがつ} is February; the small か makes a length."),
  mc("How do you say \"the 20th\" of the month?", ["はつか", "にじゅうにち", "にじゅうか", "ふつか"], "{二十日|はつか} is its own word; ふつか is the 2nd."),
  mc("Which means \"about two hours\"?", ["{二時間|にじかん}ぐらい", "{二時|にじ}ごろ", "{二時間|にじかん}から", "{二回|にかい}ぐらい"], "ぐらい after a length; ごろ is around a point in time."),
  mc("How do you say 2 p.m.?", ["{午後|ごご}{二時|にじ}", "{二時|にじ}{午後|ごご}", "{午前|ごぜん}{二時|にじ}", "{二時半|にじはん}"], "{午前|ごぜん} and {午後|ごご} go before the time."),
  mc("Which means \"Yesterday was Sunday\"?", ["{昨日|きのう}は{日曜日|にちようび}でした。", "{昨日|きのう}は{日曜日|にちようび}です。", "{明日|あした}は{日曜日|にちようび}でした。", "{昨日|きのう}は{月曜日|げつようび}でした。"], "Past with a noun: でした."),
  mc("You want to know when a shop closes. What do you ask?", ["{何時|なんじ}までですか。", "{何時|なんじ}からですか。", "まで{何時|なんじ}ですか。", "{何曜日|なんようび}ですか。"], "まで = until; it follows the question word."),
  pairs("Match each time word to its meaning.", [["{先週|せんしゅう}", "last week"], ["{来月|らいげつ}", "next month"], ["{今年|ことし}", "this year"], ["{毎日|まいにち}", "every day"]], "{先|せん}, {今|こん}, {来|らい} and {毎|まい} build the grid."),
  wo(["{休|やす}み", "は", "{月曜日|げつようび}", "から", "{水曜日|すいようび}", "まで", "です"], "My time off is from Monday to Wednesday.", "X から Y まで, each particle after its word."),
  tr("What month is your birthday?", "お{誕生日|たんじょうび}は{何月|なんがつ}ですか。", ["{誕生日|たんじょうび}は{何月|なんがつ}ですか。", "お{誕生日|たんじょうび}は{何月|なんがつ}ですか"], "{何月|なんがつ} asks the month; お makes it polite.", "Translate into Japanese."),
  fb("{夏休|なつやす}みは{七月|しちがつ}{二十日|はつか}___です。", "から", [], "から = from; it follows the date.", "Complete: \"Summer vacation is from July 20th.\""),
  Say("すみません、{今|いま}、{何時|なんじ}ですか。", "Excuse me, what time is it now?", "{今|いま} starts the question; no word for \"it\"."),
  Say("{誕生日|たんじょうび}は{四月|しがつ}{十四日|じゅうよっか}です。", "My birthday is April 14th.", "しがつ and じゅうよっか: both special readings."),
  say("ジムは{一週間|いっしゅうかん}に{二回|にかい}、{一時間|いちじかん}ぐらいです。", "The gym is twice a week, about an hour: period + に + times, length + ぐらい.", "Read it aloud: ジムは{一週間|いっしゅうかん}に{二回|にかい}、{一時間|いちじかん}ぐらいです。"),
];

// ---------------------------------------------------------------- Unit 4
const U04_CHECK: Exercise[] = [
  hear("{昨日|きのう}はどこにも{行|い}きませんでした。", "Listen. What does the speaker say?", ["I didn't go anywhere yesterday.", "I went somewhere yesterday.", "I'm not going anywhere tomorrow.", "Where did you go yesterday?"], "どこにも + a negative: nowhere. ませんでした: didn't."),
  hear("{毎朝|まいあさ}、{電車|でんしゃ}で{会社|かいしゃ}に{行|い}きます。", "Listen. What does the speaker do?", ["Goes to work by train every morning", "Goes to work by bus every morning", "Went to work by train this morning", "Walks to work every morning"], "{電車|でんしゃ}で = by train; {毎朝|まいあさ} + ます = a habit."),
  hear("{十時|じゅうじ}に{図書館|としょかん}で{友|とも}だちと{勉強|べんきょう}しました。", "Listen. What did the speaker do?", ["Studied with a friend at the library at ten", "Will study with a friend at the library at ten", "Studied alone at the library at ten", "Went to the library with a friend at two"], "に for the time, で for the place, と for the person, ました for the past."),
  dict("{何|なに}も{食|た}べませんでした。", ["なにもたべませんでした。"], "{何|なに}も + a negative: nothing."),
  mc("Which means \"I went to Tokyo\"?", ["{東京|とうきょう}に{行|い}きました。", "{東京|とうきょう}で{行|い}きました。", "{東京|とうきょう}を{行|い}きました。", "{東京|とうきょう}に{行|い}きます。"], "Destination + に; past ました."),
  mc("How do you say \"I read books in the park\"?", ["{公園|こうえん}で{本|ほん}を{読|よ}みます。", "{公園|こうえん}に{本|ほん}を{読|よ}みます。", "{公園|こうえん}を{本|ほん}で{読|よ}みます。", "{公園|こうえん}と{本|ほん}を{読|よ}みます。"], "Reading is an activity, so the place takes で."),
  mc("Which sentence is correct?", ["{明日|あした}、{京都|きょうと}に{行|い}きます。", "{明日|あした}に{京都|きょうと}に{行|い}きます。", "{明日|あした}、{京都|きょうと}で{行|い}きます。", "{明日|あした}、{京都|きょうと}に{行|い}きました。"], "{明日|あした} takes no に, a destination takes に, and tomorrow needs ます."),
  mc("How do you say \"I don't drink alcohol much\"?", ["お{酒|さけ}はあまり{飲|の}みません。", "お{酒|さけ}はあまり{飲|の}みます。", "お{酒|さけ}をあまり{飲|の}みました。", "お{酒|さけ}は{全然|ぜんぜん}{飲|の}みます。"], "あまり and {全然|ぜんぜん} need a negative verb."),
  mc("A friend asks {何|なに}か{食|た}べますか. You don't want anything. What do you say?", ["いいえ、{何|なに}も{食|た}べません。", "いいえ、{何|なに}か{食|た}べません。", "はい、{何|なに}も{食|た}べます。", "いいえ、{何|なに}を{食|た}べません。"], "か in the question becomes も in the negative answer."),
  mc("How do you say \"I came on foot\"?", ["{歩|ある}いて{来|き}ました。", "{足|あし}で{来|き}ました。", "{歩|ある}いてで{来|き}ました。", "{歩|ある}きます{来|き}ました。"], "On foot is {歩|ある}いて, with no で."),
  mc("How do you ask \"Who did you go with?\"", ["だれと{行|い}きましたか。", "だれで{行|い}きましたか。", "だれに{行|い}きましたか。", "だれを{行|い}きましたか。"], "People you're with take と."),
  pairs("Match each verb to its meaning.", [["{食|た}べます", "eat"], ["{飲|の}みます", "drink"], ["{見|み}ます", "watch"], ["{聞|き}きます", "listen"]], "All four take an object with を."),
  wo(["{土曜日|どようび}に", "{友|とも}だちと", "{映画|えいが}を", "{見|み}ました"], "I saw a movie with a friend on Saturday.", "Time + に, person + と, object + を, verb last."),
  tr("I didn't go to school yesterday.", "{昨日|きのう}は{学校|がっこう}に{行|い}きませんでした。", ["{昨日|きのう}、{学校|がっこう}に{行|い}きませんでした。", "{昨日|きのう}{学校|がっこう}に{行|い}きませんでした。", "{昨日|きのう}は{学校|がっこう}へ{行|い}きませんでした。"], "Past negative: ませんでした.", "Translate into Japanese."),
  fb("{毎晩|まいばん}{十一時|じゅういちじ}___{寝|ね}ます。", "に", ["ごろ", "ごろに"], "A clock time takes に.", "Complete: \"I go to bed at eleven every night.\""),
  Say("{週末|しゅうまつ}は{何|なに}をしましたか。", "What did you do on the weekend?", "{何|なに}を + しましたか asks what someone did."),
  Say("{毎日|まいにち}、バスで{学校|がっこう}に{行|い}きます。", "I go to school by bus every day.", "で for the means, に for the destination."),
  say("{日曜日|にちようび}はうちで{本|ほん}を{読|よ}みました。それから、{一人|ひとり}で{晩|ばん}ご{飯|はん}を{食|た}べました。", "A Sunday at home: で for the place, を for the object, それから to link.", "Read it aloud: {日曜日|にちようび}はうちで{本|ほん}を{読|よ}みました。それから、{一人|ひとり}で{晩|ばん}ご{飯|はん}を{食|た}べました。"),
];

// ---------------------------------------------------------------- Unit 5
const U05_CHECK: Exercise[] = [
  hear("このかばんは{高|たか}くなかったです。", "Listen. What does the speaker say?", ["The bag wasn't expensive.", "The bag was expensive.", "The bag isn't expensive.", "The bag was cheap."], "くなかった: wasn't."),
  hear("{静|しず}かできれいな{町|まち}でした。", "Listen. What does the speaker say?", ["It was a quiet, pretty town.", "It's a quiet, pretty town.", "The town wasn't quiet.", "It was a lively, pretty town."], "で links a な-adjective; でした puts it in the past."),
  hear("{青|あお}いシャツと{白|しろ}いかばんです。", "Listen. What colors are they?", ["A blue shirt and a white bag", "A white shirt and a blue bag", "A red shirt and a white bag", "A blue shirt and a black bag"], "{青|あお}い = blue, {白|しろ}い = white."),
  dict("{今日|きょう}はとても{寒|さむ}いですね。", ["きょうはとてもさむいですね。"], "{寒|さむ}い is cold weather; ね invites agreement."),
  mc("How do you say \"It was fun\"?", ["{楽|たの}しかったです。", "{楽|たの}しいでした。", "{楽|たの}しかったでした。", "{楽|たの}しくでした。"], "The い-adjective takes the past itself; never いでした."),
  mc("How do you say \"It isn't good\"?", ["よくないです。", "いくないです。", "いいじゃありません。", "よいくないです。"], "いい uses よ in every changed form."),
  mc("How do you say \"a pretty flower\"?", ["きれいな{花|はな}", "きれい{花|はな}", "きれいの{花|はな}", "きれくて{花|はな}"], "きれい is a な-adjective: な before a noun."),
  mc("How do you say \"The station wasn't convenient\"?", ["{駅|えき}は{便利|べんり}じゃありませんでした。", "{駅|えき}は{便利|べんり}くなかったです。", "{駅|えき}は{便利|べんり}じゃありません。", "{駅|えき}は{便利|べんり}でした。"], "な-adjectives work like nouns: じゃありませんでした."),
  mc("You offer a guest some coffee. What do you say?", ["コーヒーはいかがですか。", "コーヒーはどんなですか。", "コーヒーはどうでしたか。", "コーヒーは{何|なん}ですか。"], "いかが is the polite offer."),
  mc("How do you say \"It's not very expensive\"?", ["あまり{高|たか}くないです。", "あまり{高|たか}いです。", "とても{高|たか}くないです。", "{全然|ぜんぜん}{高|たか}いです。"], "あまり and {全然|ぜんぜん} need a negative."),
  mc("Your tea is too hot to drink. What do you say?", ["{熱|あつ}いです。", "{暑|あつ}いです。", "{辛|から}いです。", "{寒|さむ}いです。"], "{熱|あつ}い for things you touch; {暑|あつ}い for the weather."),
  pairs("Match each adjective to its meaning.", [["{大|おお}きい", "big"], ["{古|ふる}い", "old (things)"], ["{静|しず}か", "quiet"], ["{便利|べんり}", "convenient"]], "Two い-adjectives and two な-adjectives."),
  wo(["{安|やす}くて", "おいしい", "{店|みせ}", "です"], "It's a cheap, tasty restaurant.", "くて links; the last adjective goes straight before the noun."),
  tr("What kind of town is it?", "どんな{町|まち}ですか。", ["どんなまちですか。", "どんな{町|まち}ですか"], "どんな always needs a noun.", "Translate into Japanese."),
  fb("{昨日|きのう}は{頭|あたま}が{痛|いた}___です。", "かった", [], "{痛|いた}い → {痛|いた}かった for the past.", "Complete: \"Yesterday I had a headache.\""),
  Say("{旅行|りょこう}はどうでしたか。", "How was the trip?", "どう + でした asks how it was."),
  Say("この{部屋|へや}は{広|ひろ}くて{明|あか}るいです。", "This room is spacious and bright.", "くて links two い-adjectives."),
  say("{私|わたし}の{町|まち}は{小|ちい}さくて{静|しず}かです。でも、{駅|えき}はあまり{近|ちか}くないです。", "My town: くて to link, でも for a downside, あまり with a negative.", "Read it aloud: {私|わたし}の{町|まち}は{小|ちい}さくて{静|しず}かです。でも、{駅|えき}はあまり{近|ちか}くないです。"),
];

// ---------------------------------------------------------------- Unit 6
const U06_CHECK: Exercise[] = [
  hear("{机|つくえ}の{上|うえ}に{猫|ねこ}がいます。", "Listen. What does the speaker say?", ["There's a cat on the desk.", "There's a cat under the desk.", "There's a dog on the desk.", "The cat isn't on the desk."], "{上|うえ} = on; a cat is alive, so います."),
  hear("{駅|えき}の{東口|ひがしぐち}の{前|まえ}にいます。", "Listen. Where is the speaker?", ["In front of the station's east exit", "Behind the station's east exit", "In front of the west exit", "Near the north exit"], "{東口|ひがしぐち} = east exit; {前|まえ} = in front of."),
  hear("ビールを{三本|さんぼん}とジュースを{二本|にほん}ください。", "Listen. What is the order?", ["Three bottles of beer and two of juice", "Two bottles of beer and three of juice", "Three bottles of beer and one of juice", "Three glasses of beer and two of juice"], "{本|ほん} counts bottles: さんぼん, にほん."),
  dict("{財布|さいふ}はかばんの{中|なか}にあります。", ["さいふはかばんのなかにあります。"], "A known thing + は, then the place + に."),
  mc("How do you say \"There's a dog in the park\"?", ["{公園|こうえん}に{犬|いぬ}がいます。", "{公園|こうえん}に{犬|いぬ}があります。", "{公園|こうえん}で{犬|いぬ}がいます。", "{公園|こうえん}は{犬|いぬ}にいます。"], "Place + に, alive + います."),
  mc("How do you ask where the post office is?", ["{郵便局|ゆうびんきょく}はどこにありますか。", "{郵便局|ゆうびんきょく}はどこでありますか。", "どこは{郵便局|ゆうびんきょく}にありますか。", "{郵便局|ゆうびんきょく}はどこにいますか。"], "A known place: は, どこに, あります."),
  mc("How do you say \"between the bank and the bookstore\"?", ["{銀行|ぎんこう}と{本屋|ほんや}の{間|あいだ}", "{銀行|ぎんこう}の{本屋|ほんや}の{間|あいだ}", "{間|あいだ}の{銀行|ぎんこう}と{本屋|ほんや}", "{銀行|ぎんこう}と{本屋|ほんや}と{間|あいだ}"], "X と Y の{間|あいだ}: の only once."),
  mc("How do you say \"six bottles\" with the counter {本|ほん}?", ["ろっぽん", "ろくほん", "ろくぼん", "むっぽん"], "After 6, a small っ and h → p."),
  mc("How do you say \"We're a family of four\"?", ["{家族|かぞく}は{四人|よにん}です。", "{家族|かぞく}は{四人|よんにん}です。", "{家族|かぞく}は{四|よっ}つです。", "{家族|かぞく}は{四枚|よんまい}です。"], "People: {人|にん}, and four people is よにん."),
  mc("Which counter do you use for three T-shirts?", ["{三枚|さんまい}", "{三本|さんぼん}", "{三台|さんだい}", "{三冊|さんさつ}"], "Flat things: {枚|まい}."),
  mc("At a restaurant you hear {何名様|なんめいさま}ですか. There are two of you. What do you say?", ["{二人|ふたり}です。", "{二名様|にめいさま}です。", "{二|ふた}つです。", "{二人|ににん}です。"], "Answer with the plain counter; {様|さま} is never for yourself."),
  pairs("Match each counter to what it counts.", [["{冊|さつ}", "books"], ["{台|だい}", "cars and machines"], ["{匹|ひき}", "small animals"], ["{杯|はい}", "cups and glasses"]], "Choose the counter by shape and kind."),
  wo(["{部屋|へや}に", "いすが", "{四|よっ}つ", "あります"], "There are four chairs in the room.", "The number goes after the particle, right before the verb."),
  tr("I only drank coffee.", "コーヒーだけ{飲|の}みました。", ["コーヒーだけを{飲|の}みました。", "コーヒーだけのみました。"], "だけ goes right after what it limits.", "Translate into Japanese."),
  fb("{机|つくえ}の{上|うえ}に{本|ほん}___ペンなどがあります。", "や", [], "や〜など: a sample list.", "Complete: \"On the desk there are books, pens and so on.\""),
  Say("すみません、この{近|ちか}くにコンビニはありますか。", "Excuse me, is there a convenience store near here?", "この{近|ちか}くに + は + ありますか."),
  Say("りんごを{五|いつ}つください。", "Five apples, please.", "The number goes after を, right before the verb."),
  say("{私|わたし}の{部屋|へや}にはベッドと{机|つくえ}があります。{窓|まど}の{前|まえ}に{猫|ねこ}が{一匹|いっぴき}います。", "A room: に for the place, と for a full list, います and {一匹|いっぴき} for the cat.", "Read it aloud: {私|わたし}の{部屋|へや}にはベッドと{机|つくえ}があります。{窓|まど}の{前|まえ}に{猫|ねこ}が{一匹|いっぴき}います。"),
];

// ---------------------------------------------------------------- Unit 7
const U07_CHECK: Exercise[] = [
  hear("{兄|あに}が{二人|ふたり}と{妹|いもうと}が{一人|ひとり}います。", "Listen. Who is in the speaker's family?", ["Two older brothers and one younger sister", "One older brother and two younger sisters", "Two younger brothers and one older sister", "Two older sisters and one younger brother"], "{兄|あに} = my older brother, {妹|いもうと} = my younger sister."),
  hear("{田中|たなか}さんのお{母|かあ}さんは{料理|りょうり}が{上手|じょうず}です。", "Listen. What does the speaker say?", ["Ms. Tanaka's mother is good at cooking.", "My mother is good at cooking.", "Ms. Tanaka is good at cooking.", "Ms. Tanaka's mother likes cooking."], "お{母|かあ}さん = someone else's mother; {上手|じょうず} = good at."),
  hear("{土曜日|どようび}に{一緒|いっしょ}に{買|か}い{物|もの}に{行|い}きませんか。", "Listen. What is the speaker doing?", ["Inviting you shopping on Saturday", "Asking if you went shopping on Saturday", "Saying they don't shop on Saturdays", "Suggesting shopping on Sunday"], "{一緒|いっしょ}に + ませんか = an invitation."),
  dict("{新|あたら}しい{靴|くつ}がほしいです。", ["あたらしいくつがほしいです。"], "A thing you want: が + ほしいです."),
  mc("You tell a stranger that your mother is a teacher. What do you say?", ["{母|はは}は{先生|せんせい}です。", "お{母|かあ}さんは{先生|せんせい}です。", "{母|はは}さんは{先生|せんせい}です。", "ご{母|はは}は{先生|せんせい}です。"], "Your own family: the plain word, no さん."),
  mc("How do you say \"I like cats\"?", ["{猫|ねこ}が{好|す}きです。", "{猫|ねこ}を{好|す}きです。", "{猫|ねこ}に{好|す}きです。", "{猫|ねこ}が{好|す}きます。"], "{好|す}き is a な-adjective: が, and です."),
  mc("Someone says {日本語|にほんご}が{上手|じょうず}ですね！ What do you answer?", ["いいえ、まだまだです。", "はい、{上手|じょうず}です。", "はい、{得意|とくい}です。", "いいえ、{下手|へた}じゃありません。"], "Never praise yourself: a modest no."),
  mc("How do you say \"I wanted to go\"?", ["{行|い}きたかったです。", "{行|い}きたいでした。", "{行|い}きましたいです。", "{行|い}きたくなかったです。"], "たい changes like an い-adjective: たかった."),
  mc("How do you say \"I want a car\"?", ["{車|くるま}がほしいです。", "{車|くるま}が{買|か}いほしいです。", "{車|くるま}をほしいます。", "{車|くるま}がたいです。"], "A thing: ほしい. An action: stem + たい."),
  mc("A friend invites you to a movie on Saturday, but you can't go. What do you say?", ["すみません、{土曜日|どようび}はちょっと…。", "いいえ、{行|い}きません。", "いいですね。", "{行|い}きましょう。"], "A soft no: sorry, and leave it unfinished."),
  mc("You offer to carry someone's bag. What do you say?", ["かばんを{持|も}ちましょうか。", "かばんを{持|も}ちませんか。", "かばんを{持|も}ちたいですか。", "かばんを{持|も}ちましょう。"], "ましょうか = shall I?"),
  pairs("Match each family word to its meaning.", [["{父|ちち}", "my father"], ["お{父|とう}さん", "someone's father"], ["{姉|あね}", "my older sister"], ["{妹|いもうと}さん", "someone's younger sister"]], "Your own family: plain words. Others': お〜さん or さん."),
  wo(["{図書館|としょかん}へ", "{本|ほん}を", "{借|か}りに", "{行|い}きます"], "I'm going to the library to borrow books.", "Stem + に + {行|い}きます for a purpose."),
  tr("How many people are in your family?", "{何人家族|なんにんかぞく}ですか。", ["ご{家族|かぞく}は{何人|なんにん}ですか。", "{家族|かぞく}は{何人|なんにん}ですか。", "なんにんかぞくですか。"], "{何人家族|なんにんかぞく}: a how-many-person family.", "Translate into Japanese."),
  fb("{何時|なんじ}に{会|あ}い___か。", "ましょう", [], "ましょうか plans a detail together.", "Complete: \"What time shall we meet?\""),
  Say("{一緒|いっしょ}に{昼|ひる}ご{飯|はん}を{食|た}べませんか。", "Would you like to have lunch together?", "{一緒|いっしょ}に + ませんか."),
  Say("{私|わたし}は{音楽|おんがく}が{大好|だいす}きです。", "I love music.", "{大好|だいす}き with が."),
  say("{父|ちち}は{五十歳|ごじゅっさい}です。テニスが{上手|じょうず}です。{来年|らいねん}、{京都|きょうと}へ{旅行|りょこう}に{行|い}きたいです。", "My father: age with {歳|さい}, {上手|じょうず} with が, a wish with たい.", "Read it aloud: {父|ちち}は{五十歳|ごじゅっさい}です。テニスが{上手|じょうず}です。{来年|らいねん}、{京都|きょうと}へ{旅行|りょこう}に{行|い}きたいです。"),
];

// ---------------------------------------------------------------- Unit 8
const U08_CHECK: Exercise[] = [
  hear("すみません、ゆっくり{話|はな}してください。", "Listen. What is the speaker asking?", ["Please speak slowly.", "Please say it again.", "Please wait a moment.", "May I speak slowly?"], "ゆっくり = slowly; てください = please do."),
  hear("{今|いま}、{雨|あめ}が{降|ふ}っています。", "Listen. What does the speaker say?", ["It's raining now.", "It rained.", "It'll rain later.", "It isn't raining now."], "ています = happening now."),
  hear("まっすぐ{行|い}って、{二|ふた}つ{目|め}の{角|かど}を{左|ひだり}に{曲|ま}がってください。", "Listen. What should you do?", ["Go straight and turn left at the second corner", "Go straight and turn right at the second corner", "Turn left at the first corner", "Go straight past two traffic lights"], "{二|ふた}つ{目|め}の{角|かど} = the second corner; {左|ひだり} = left."),
  dict("{写真|しゃしん}を{撮|と}ってもいいですか。", ["しゃしんをとってもいいですか。"], "て-form + もいいですか asks permission."),
  mc("What is the て-form of {待|ま}ちます?", ["{待|ま}って", "{待|ま}ちて", "{待|ま}んで", "{待|ま}いて"], "ち → って."),
  mc("What is the て-form of {行|い}きます?", ["{行|い}って", "{行|い}いて", "{行|い}きて", "{行|い}んで"], "The one exception: {行|い}って."),
  mc("What is the て-form of {飲|の}みます?", ["{飲|の}んで", "{飲|の}みて", "{飲|の}って", "{飲|の}いで"], "み → んで."),
  mc("Someone asks if you know Mr. Sato. You don't. What do you say?", ["いいえ、{知|し}りません。", "いいえ、{知|し}っていません。", "いいえ、{知|し}りませんでした。", "いいえ、{知|し}っています。"], "I don't know: {知|し}りません, never {知|し}っていません."),
  mc("How do you say \"I live in Osaka\"?", ["{大阪|おおさか}に{住|す}んでいます。", "{大阪|おおさか}で{住|す}んでいます。", "{大阪|おおさか}に{住|す}みます。", "{大阪|おおさか}を{住|す}んでいます。"], "A lasting state: ています; where you live takes に."),
  mc("Someone asks ここに{座|すわ}ってもいいですか. That's fine. What do you say?", ["はい、どうぞ。", "はい、{座|すわ}ってはいけません。", "いいえ、どうぞ。", "はい、{座|すわ}ってもいいですか。"], "Yes: はい、どうぞ。"),
  mc("A sign says you must not take photos here. Which sentence says that?", ["ここで{写真|しゃしん}を{撮|と}ってはいけません。", "ここで{写真|しゃしん}を{撮|と}ってもいいです。", "ここで{写真|しゃしん}を{撮|と}ってください。", "ここで{写真|しゃしん}を{撮|と}っています。"], "てはいけません states a rule."),
  pairs("Match each verb to its て-form.", [["{書|か}きます", "{書|か}いて"], ["{泳|およ}ぎます", "{泳|およ}いで"], ["{話|はな}します", "{話|はな}して"], ["{来|き}ます", "{来|き}て"]], "き → いて, ぎ → いで, し → して; {来|き}ます is irregular."),
  wo(["{手|て}を", "{洗|あら}ってから", "{食|た}べて", "ください"], "Please wash your hands before you eat.", "てから: after doing the first, do the second."),
  tr("What are you doing now?", "{今|いま}、{何|なに}をしていますか。", ["{今|いま}{何|なに}をしていますか。", "いま、なにをしていますか。", "{今|いま}、{何|なに}をしていますか"], "Action in progress: ています.", "Translate into Japanese."),
  fb("{昨日|きのう}は{買|か}い{物|もの}を___、{映画|えいが}を{見|み}ました。", "して", [], "て links actions; only the last verb carries the past.", "Complete: \"Yesterday I went shopping and then saw a movie.\""),
  Say("すみません、もう{一度|いちど}{言|い}ってください。", "Excuse me, please say it once more.", "すみません softens the request."),
  Say("すみません、{駅|えき}はどう{行|い}きますか。", "Excuse me, how do I get to the station?", "どう{行|い}きますか asks for the route."),
  say("{私|わたし}は{東京|とうきょう}に{住|す}んでいます。{毎朝|まいあさ}{起|お}きて、コーヒーを{飲|の}んでから、{会社|かいしゃ}に{行|い}きます。", "A morning: ています for a lasting state, て and てから for the order.", "Read it aloud: {私|わたし}は{東京|とうきょう}に{住|す}んでいます。{毎朝|まいあさ}{起|お}きて、コーヒーを{飲|の}んでから、{会社|かいしゃ}に{行|い}きます。"),
];

// ---------------------------------------------------------------- Unit 9
const U09_CHECK: Exercise[] = [
  hear("{電車|でんしゃ}はバスより{速|はや}いです。", "Listen. What does the speaker say?", ["The train is faster than the bus.", "The bus is faster than the train.", "The train is as fast as the bus.", "The train is the fastest."], "より marks the \"than\" side: the bus."),
  hear("{雨|あめ}ですから、{家|いえ}にいます。", "Listen. What does the speaker say?", ["It's raining, so I'm staying home.", "I'm staying home, but it's raining.", "It's raining at home.", "It isn't raining, so I'm going out."], "Reason + から, then the result."),
  hear("もう{昼|ひる}ご{飯|はん}を{食|た}べましたか。", "Listen. What is being asked?", ["Have you had lunch yet?", "Are you going to have lunch?", "Didn't you eat lunch?", "Shall we have lunch?"], "もう + ましたか = yet?"),
  dict("{寒|さむ}くなりましたね。", ["さむくなりましたね。"], "{寒|さむ}い → {寒|さむ}く + なりました: it's gotten cold."),
  mc("Someone asks お{茶|ちゃ}とコーヒーとどちらが{好|す}きですか. You prefer coffee. What do you say?", ["コーヒーのほうが{好|す}きです。", "コーヒーより{好|す}きです。", "コーヒーが{一番|いちばん}です。", "コーヒーのほうは{好|す}きです。"], "The winner of two takes のほうが."),
  mc("How do you say \"the highest mountain in Japan\"?", ["{日本|にほん}で{一番|いちばん}{高|たか}い{山|やま}", "{日本|にほん}より{高|たか}い{山|やま}", "{日本|にほん}の{高|たか}い{一番|いちばん}{山|やま}", "{一番|いちばん}{日本|にほん}で{高|たか}い{山|やま}"], "Group + で + {一番|いちばん} + adjective + noun."),
  mc("A friend asks if you've eaten. You haven't yet. What do you say?", ["まだ{食|た}べていません。", "まだ{食|た}べませんでした。", "もう{食|た}べました。", "もう{食|た}べません。"], "Not yet: まだ + ていません."),
  mc("What is the ない form of {買|か}います?", ["{買|か}わない", "{買|か}あない", "{買|か}いない", "{買|か}らない"], "い + ます verbs take わ: {買|か}わない."),
  mc("How do you tell a friend \"Tanaka is coming tomorrow\" in plain speech?", ["{田中|たなか}さんは{明日|あした}{来|く}る。", "{田中|たなか}さんは{明日|あした}{来|き}る。", "{田中|たなか}さんは{明日|あした}{来|こ}る。", "{田中|たなか}さんは{明日|あした}{来|き}ない。"], "The dictionary form of {来|き}ます is {来|く}る."),
  mc("How do you say \"Please don't worry\"?", ["{心配|しんぱい}しないでください。", "{心配|しんぱい}しないてください。", "{心配|しんぱい}してはいけません。", "{心配|しんぱい}しないください。"], "ない + でください."),
  mc("How do you say \"I want to become a teacher\"?", ["{先生|せんせい}になりたいです。", "{先生|せんせい}がなりたいです。", "{先生|せんせい}でたいです。", "{先生|せんせい}くなりたいです。"], "Noun + に + なります; + たい."),
  pairs("Match each verb to its ない form.", [["{飲|の}みます", "{飲|の}まない"], ["{食|た}べます", "{食|た}べない"], ["します", "しない"], ["{来|き}ます", "{来|こ}ない"]], "Group 1 slides to the a-sound; group 2 adds ない; する and くる are irregular."),
  wo(["{寝|ね}る", "{前|まえ}に", "{本|ほん}を", "{読|よ}みます"], "I read before going to bed.", "Dictionary form + {前|まえ}に."),
  tr("My hobby is watching movies.", "{私|わたし}の{趣味|しゅみ}は{映画|えいが}を{見|み}ることです。", ["{趣味|しゅみ}は{映画|えいが}を{見|み}ることです。", "しゅみはえいがをみることです。", "{私|わたし}の{趣味|しゅみ}は{映画|えいが}を{見|み}ることです"], "An action as a noun: dictionary form + こと.", "Translate into Japanese."),
  fb("{音楽|おんがく}を{聞|き}き___{勉強|べんきょう}します。", "ながら", [], "Stem + ながら; the main action comes last.", "Complete: \"I study while listening to music.\""),
  Say("この{店|みせ}は{高|たか}いですが、おいしいです。", "This place is expensive, but it's good.", "が after a sentence means but."),
  Say("{泳|およ}ぐことができます。", "I can swim.", "Dictionary form + ことができます."),
  say("{授業|じゅぎょう}の{後|あと}で、{友|とも}だちと{食事|しょくじ}をしました。{寒|さむ}くなりましたから、{温|あたた}かいラーメンを{食|た}べました。", "After class: の{後|あと}で, なりました and a reason with から.", "Read it aloud: {授業|じゅぎょう}の{後|あと}で、{友|とも}だちと{食事|しょくじ}をしました。{寒|さむ}くなりましたから、{温|あたた}かいラーメンを{食|た}べました。"),
];

const U10_CHECK: Exercise[] = [
  hear("{図書館|としょかん}で{友|とも}だちと{勉強|べんきょう}しました。", "Listen. What does the speaker say?", ["I studied with a friend at the library.", "I was at the library with a friend.", "I'm going to study at the library.", "My friend studied at the library."], "で marks where the action happens; と marks who with."),
  hear("{会議|かいぎ}は{三時|さんじ}からです。でも、{部屋|へや}が{変|か}わりました。", "Listen. What has changed?", ["The room", "The time", "The day", "Nothing"], "でも brings the correction: the time stays, the room changes."),
  hear("{行|い}ってきます。", "Listen. What is the best reply?", ["{行|い}ってらっしゃい。", "お{帰|かえ}りなさい。", "どういたしまして。", "いただきます。"], "Someone leaving: {行|い}ってらっしゃい."),
  dict("{電気|でんき}をつけてもいいですか。", ["でんきをつけてもいいですか。"], "{電気|でんき}をつけます: turn on the light; + てもいいですか."),
  mc("How do you say \"I run in the park every morning\"?", ["{毎朝|まいあさ}、{公園|こうえん}で{走|はし}ります。", "{毎朝|まいあさ}、{公園|こうえん}に{走|はし}ります。", "{毎朝|まいあさ}、{公園|こうえん}を{走|はし}ります。", "{毎朝|まいあさ}に、{公園|こうえん}で{走|はし}ります。"], "{走|はし}ります is an action, so the place takes で. {毎朝|まいあさ} takes no に."),
  mc("How do you say \"There's a cat on the desk\"?", ["{机|つくえ}の{上|うえ}に{猫|ねこ}がいます。", "{机|つくえ}の{上|うえ}で{猫|ねこ}がいます。", "{机|つくえ}の{上|うえ}に{猫|ねこ}があります。", "{机|つくえ}に{上|うえ}の{猫|ねこ}がいます。"], "Being somewhere takes に; animals take います."),
  mc("How do you say \"It wasn't very expensive\"?", ["あまり{高|たか}くなかったです。", "あまり{高|たか}かったです。", "あまり{高|たか}いじゃなかったです。", "とても{高|たか}くなかったです。"], "あまり needs a negative; the past is in the adjective: くなかった."),
  mc("How do you say \"a quiet, pretty town\"?", ["{静|しず}かできれいな{町|まち}", "{静|しず}かくてきれいな{町|まち}", "{静|しず}かなきれいな{町|まち}", "{静|しず}かてきれいな{町|まち}"], "な-adjectives link with で."),
  mc("Which reading is right for {二十日|はつか}?", ["はつか", "にじゅうにち", "ふつか", "はっか"], "A special reading: the 20th is はつか."),
  mc("At a restaurant the staff ask {何名様|なんめいさま}ですか. You're two. What do you say?", ["{二人|ふたり}です。", "{二|ふた}つです。", "{二名|にめい}さまです。", "{二本|にほん}です。"], "People count with {人|にん}: {一人|ひとり}, {二人|ふたり}."),
  mc("A colleague says お{先|さき}に{失礼|しつれい}します as they leave work. What do you say?", ["お{疲|つか}れさまでした。", "{行|い}ってらっしゃい。", "お{帰|かえ}りなさい。", "いらっしゃいませ。"], "The set reply to leaving work first."),
  pairs("Match each verb to its noun.", [["めがね", "かけます"], ["シャツ", "{着|き}ます"], ["くつ", "はきます"], ["{電気|でんき}", "つけます"]], "Japanese has a different \"wear\" for each part of the body."),
  wo(["{晩|ばん}ご{飯|はん}を", "{食|た}べた", "{後|あと}で", "{散歩|さんぽ}します"], "I take a walk after dinner.", "た form + {後|あと}で, the main verb last."),
  tr("Does this train stop at Shinjuku?", "この{電車|でんしゃ}は{新宿|しんじゅく}に{止|と}まりますか。", ["この{電車|でんしゃ}は{新宿|しんじゅく}に{止|と}まりますか", "このでんしゃはしんじゅくにとまりますか。"], "Stop at a place: に + {止|と}まります.", "Translate into Japanese."),
  fb("{寝|ね}る___、{歯|は}を{磨|みが}きます。", "{前|まえ}に", ["まえに"], "Dictionary form + {前|まえ}に, even for the past.", "Complete: \"Before going to bed, I brush my teeth.\""),
  Say("{袋|ふくろ}はいりません。カードで{払|はら}ってもいいですか。", "I don't need a bag. May I pay by card?", "いりません, then てもいいですか to check."),
  Say("{駅|えき}を{出|で}て、{二|ふた}つ{目|め}の{角|かど}を{右|みぎ}に{曲|ま}がってください。", "Leave the station and turn right at the second corner.", "て chains the steps; the turn takes に."),
  say("{初|はじ}めて{京都|きょうと}に{行|い}きました。お{寺|てら}はとてもきれいでしたが、{人|ひと}が{多|おお}かったです。また{行|い}きたいです。", "A diary: past forms, が for but and たい.", "Read it aloud: {初|はじ}めて{京都|きょうと}に{行|い}きました。お{寺|てら}はとてもきれいでしたが、{人|ひと}が{多|おお}かったです。また{行|い}きたいです。"),
];

export const A1_FIXES: Record<string, (l: Lesson) => Lesson> = {
  // ---------------------------------------------------------------- Unit 1
  "a1-greetings-1": table("Goodbye and good night", tbl("Greetings by time and person", ["When", "Polite", "To friends and family"], [["morning", "おはようございます", "おはよう"], ["daytime", "こんにちは", "(not used at home)"], ["evening", "こんばんは", "(not used at home)"], ["parting", "さようなら (for a while)", "じゃあね, またね"], ["going to bed", "おやすみなさい", "おやすみ"]])),
  "a1-greetings-2": fix(
    table("Bowing", tbl("Thanks, sorry and the table", ["Situation", "Phrase", "Note"], [["thanks", "ありがとうございます", "ありがとう to friends; どうも makes it stronger"], ["excuse me / sorry", "すみません", "also a thank-you for trouble"], ["a real apology to a friend", "ごめんなさい", "warmer, more personal"], ["you're welcome", "いいえ", "literally \"no, it was nothing\""], ["before eating", "いただきます", "hands together"], ["after eating", "ごちそうさまでした", "also thanks to whoever paid"]])),
    addItems(hear("どうもすみません。", "Listen. What is the speaker doing?", ["Thanking someone for their trouble", "Saying good night", "Starting a meal", "Introducing themselves"], "すみません also thanks someone for the bother they went to.")),
  ),
  "a1-self-introductions-1": table("Step 3", tbl("The three-step introduction", ["Step", "Japanese", "Meaning"], [["1", "はじめまして。", "Nice to meet you (said first)."], ["2", "スミスです。", "I'm Smith."], ["3", "よろしくお{願|ねが}いします。", "Please be kind to me."], ["more polite", "どうぞよろしくお{願|ねが}いします。", "Very pleased to meet you."], ["reply", "こちらこそ。", "Likewise."]])),
  "a1-self-introductions-2": table("Nationality", tbl("Who's who", ["Pattern", "Example", "Note"], [["{私|わたし}は + name + です", "{私|わたし}はスミスです。", "は is read wa"], ["name + さん", "{田中|たなか}さん, ゆきさん", "for others, never yourself"], ["country + {人|じん}", "アメリカ{人|じん}, {日本人|にほんじん}", "nationality"], ["name + さんは…ですか", "{田中|たなか}さんは{日本人|にほんじん}ですか。", "how to ask \"you\" without あなた"]])),
  "a1-desu-sentences-1": fix(
    table("Dropping", tbl("X は Y です", ["Topic", "は", "Comment", "です"], [["{私|わたし}", "は", "{学生|がくせい}", "です。"], ["{山田|やまだ}さん", "は", "{医者|いしゃ}", "です。"], ["(dropped)", "", "{会社員|かいしゃいん}", "です。"]], "About your own job say {教師|きょうし} (teacher), never {先生|せんせい}.")),
    addItems(hear("{私|わたし}は{教師|きょうし}です。", "Listen. What does the speaker do?", ["Teaches", "Studies", "Works in an office", "Is a doctor"], "{教師|きょうし} is how you call yourself a teacher.")),
  ),
  "a1-desu-sentences-2": table("Not X, but Y", tbl("Is and isn't", ["Meaning", "Spoken", "More formal"], [["is", "です", "です"], ["is not", "じゃありません", "ではありません"], ["is not (casual polite)", "じゃないです", ""], ["not X, but Y", "X じゃありません。Y です。", "two sentences, no \"but\""]])),
  "a1-practice-first-conversations": table("Introducing someone else", tbl("A first conversation", ["Move", "Japanese"], [["greet", "こんにちは。"], ["first meeting", "はじめまして。"], ["name", "スミスです。"], ["a fact", "アメリカ{人|じん}です。{学生|がくせい}です。"], ["close", "よろしくお{願|ねが}いします。"], ["introduce someone", "{田中|たなか}さんです。{先生|せんせい}です。"]])),
  "a1-desu-questions": table("Answering", tbl("Questions and answers", ["", "Japanese", "Meaning"], [["question", "…ですか。", "Is ...?"], ["yes", "はい、そうです。", "Yes, that's right."], ["no", "いいえ、ちがいます。", "No, that's wrong."], ["no (gentler)", "いいえ、…じゃありません。", "No, I'm not ..."], ["reaction", "そうですか。", "Oh, I see. (falling tone)"]])),
  "a1-the-particle-mo": table("Not either", tbl("は and も", ["Meaning", "Pattern", "Example"], [["as for X", "X は", "{田中|たなか}さんは{学生|がくせい}です。"], ["X too", "X も", "{山田|やまだ}さんも{学生|がくせい}です。"], ["not X either", "X も … じゃありません", "{私|わたし}も{学生|がくせい}じゃありません。"], ["wrong", "X はも", "never stack は and も"]])),
  "a1-the-particle-no": fix(
    table("Whose?", tbl("The particle の", ["Use", "Example", "Meaning"], [["possession", "{私|わたし}の{名前|なまえ}", "my name"], ["belonging", "{東京大学|とうきょうだいがく}の{学生|がくせい}", "a student at Tokyo University"], ["type", "{日本語|にほんご}の{先生|せんせい}", "a Japanese teacher"], ["whose?", "だれの{本|ほん}ですか。", "Whose book is it?"], ["mine", "{私|わたし}のです。", "It's mine."]])),
    addItems(hear("これは{田中|たなか}さんのです。", "Listen. What does it mean?", ["This is Mr. Tanaka's.", "This is Mr. Tanaka.", "This isn't Mr. Tanaka's.", "Is this Mr. Tanaka's?"], "Name + の with nothing after it: the thing is understood."), Say("{日本語|にほんご}の{先生|せんせい}です。", "She's a Japanese teacher.", "の links the subject to the noun.")),
  ),
  "a1-numbers-1-to-10": table("Two readings", tbl("Zero to ten", ["Number", "Kanji", "Reading"], [["0", "ゼロ / れい", "ゼロ"], ["1", "{一|いち}", "いち"], ["2", "{二|に}", "に"], ["3", "{三|さん}", "さん"], ["4", "{四|よん}", "よん (し)"], ["5", "{五|ご}", "ご"], ["6", "{六|ろく}", "ろく"], ["7", "{七|なな}", "なな (しち)"], ["8", "{八|はち}", "はち"], ["9", "{九|きゅう}", "きゅう (く)"], ["10", "{十|じゅう}", "じゅう"]], "For 4, 7 and 9 the first reading is the everyday one; the one in brackets turns up in set words such as {四月|しがつ} (April) and {九時|くじ} (nine o'clock).")),
  "a1-greetings-1-unit-review": unitCheck(
    ["Eighteen new questions on all of Unit 1: greetings, thanks, introductions, X は Y です and its negative, questions with か, も, の and numbers. Four are heard and three are said, then the writing task."],
    U01_CHECK,
    [tbl("Unit 1 at a glance", ["To", "Say"], [["greet", "おはようございます, こんにちは, こんばんは"], ["thank and apologize", "ありがとうございます, すみません, ごめんなさい"], ["introduce yourself", "はじめまして。〜です。よろしくお{願|ねが}いします。"], ["say what someone is", "X は Y です / じゃありません"], ["ask", "〜ですか。はい、そうです。いいえ、ちがいます。"], ["say too and whose", "も, の, だれの"]])],
  ),
  // ---------------------------------------------------------------- Unit 2
  "a1-kore-sore-are": table("Three distances", tbl("これ, それ, あれ, どれ", ["Word", "Where the thing is", "Example"], [["これ", "near me", "これは{本|ほん}です。"], ["それ", "near you", "それは{傘|かさ}です。"], ["あれ", "far from both of us", "あれは{駅|えき}です。"], ["どれ", "which one? (three or more)", "{田中|たなか}さんの{傘|かさ}はどれですか。"]], "In an answer the words switch sides: それは{何|なん}ですか → これはペンです。")),
  "a1-kono-sono-ano": table("この + noun", tbl("Alone or with a noun", ["Alone", "With a noun", "Example"], [["これ", "この + noun", "この{本|ほん}は{私|わたし}のです。"], ["それ", "その + noun", "その{傘|かさ}"], ["あれ", "あの + noun", "あの{人|ひと} / polite あの{方|かた}"], ["どれ", "どの + noun", "どの{本|ほん}ですか。"]], "Never これ{本|ほん} and never どのですか.")),
  "a1-koko-soko-asoko": table("Here, there", tbl("Places and the polite set", ["", "Place", "Polite (this way)"], [["near me", "ここ", "こちら"], ["near you", "そこ", "そちら"], ["far from both", "あそこ", "あちら"], ["where?", "どこ", "どちら"]], "すみません、トイレはどこですか。 / お{手洗|てあら}いはどちらですか。")),
  "a1-practice-this-and-that": table("In the classroom", tbl("The whole こそあど family", ["", "こ", "そ", "あ", "ど"], [["thing", "これ", "それ", "あれ", "どれ"], ["+ noun", "この", "その", "あの", "どの"], ["place", "ここ", "そこ", "あそこ", "どこ"], ["polite way", "こちら", "そちら", "あちら", "どちら"]])),
  "a1-question-words-1": fix(swap("What does {何人|なにじん}ですか ask?", hear("あの{人|ひと}は{何人|なにじん}ですか。", "Listen. What is being asked?", ["What nationality is that person?", "How many people are there?", "Who is that person?", "What language does that person speak?"], "{何人|なにじん} asks nationality; {何人|なんにん} would ask how many people.")), table("何: なん or なに", tbl("What and who", ["Question", "Reading", "Meaning"], [["{何|なん}ですか", "なん (before です and の)", "What is it?"], ["{何|なん}の{本|ほん}", "なん", "a book about what?"], ["{何語|なにご}", "なにご", "what language?"], ["{何人|なにじん}", "なにじん", "what nationality?"], ["{何人|なんにん}", "なんにん", "how many people?"], ["だれ / どなた", "", "who / who (polite)"]]))),
  "a1-question-words-2": table("どこの", tbl("Where from, when and why", ["Question", "Meaning", "Answer"], [["どこの{車|くるま}ですか。", "What make is the car?", "ドイツの{車|くるま}です。"], ["どこの{会社|かいしゃ}ですか。", "Which company?", "トヨタです。"], ["いつですか。", "When?", "{明日|あした}です。"], ["どうしてですか。", "Why?", "(reasons come later)"]], "A short answer (new information + です) sounds most natural.")),
  "a1-ne-and-yo": fix(
    table("ね: we both", tbl("ね or よ?", ["Ending", "Use it when", "Example"], [["ね", "the listener knows or feels it too", "いい{天気|てんき}ですね。"], ["ね", "you check a fact", "{田中|たなか}さんですね。"], ["よ", "you tell them something new", "あれは{駅|えき}ですよ。"], ["(none)", "a plain fact about yourself", "{私|わたし}はカナダ{人|じん}です。"]], "Too much よ with a superior sounds pushy.")),
    addItems(Say("いい{天気|てんき}ですね。", "Nice weather, isn't it?", "ね invites the listener to agree.")),
  ),
  "a1-numbers-to-10000": fix(
    table("百 and 千", tbl("Sound changes", ["Number", "Reading", "Change"], [["300", "{三百|さんびゃく}", "ひゃく → びゃく"], ["600", "{六百|ろっぴゃく}", "small っ, ぴゃく"], ["800", "{八百|はっぴゃく}", "small っ, ぴゃく"], ["3,000", "{三千|さんぜん}", "せん → ぜん"], ["8,000", "{八千|はっせん}", "small っ"], ["10,000", "{一万|いちまん}", "always いち"], ["35,000", "{三万五千|さんまんごせん}", "3.5 × {万|まん}"]])),
    swap((e) => e.type === "translate" && (e as { answer?: string }).answer === "{千五百|せんごひゃく}", Say("{千五百円|せんごひゃくえん}です。", "It's 1,500 yen.", "No いち before {千|せん}: just せん.")),
    addItems(Say("{三万五千円|さんまんごせんえん}です。", "It's 35,000 yen.", "Think 3.5 × {万|まん}: さんまん + ごせん.")),
  ),
  "a1-prices-and-shopping": table("Buying", tbl("At the shop", ["To", "Say", "Answer"], [["ask the price", "これはいくらですか。", "{三百円|さんびゃくえん}です。"], ["buy", "これをください。", "はい。"], ["order (softer)", "カレーをお{願|ねが}いします。", "かしこまりました。"], ["two things", "コーヒーとケーキをください。", ""], ["ask if they have it", "{水|みず}はありますか。", "はい、あります。/ すみません、ありません。"]], "Watch {四円|よえん}: 4 yen is よえん.")),
  "a1-practice-at-the-shop": table("At the café", tbl("Shop and café phrases", ["You hear", "Meaning", "You say"], [["いらっしゃいませ。", "Welcome.", "(a small nod)"], ["ふくろはいりますか。", "Do you need a bag?", "はい、お{願|ねが}いします。/ いいえ、{大丈夫|だいじょうぶ}です。"], ["ホットコーヒーですね。", "A hot coffee, right?", "はい。"], ["", "And also ...", "それから、ケーキをお{願|ねが}いします。"], ["", "That's all.", "{以上|いじょう}です。"]])),
  "a1-kore-sore-are-unit-review": unitCheck(
    ["Eighteen new questions on all of Unit 2: これ, この and ここ, question words, ね and よ, numbers to 10,000 and shopping. Four are heard and three are said, then the writing task."],
    U02_CHECK,
    [tbl("Unit 2 at a glance", ["To", "Say"], [["point at a thing", "これ / それ / あれ / どれ"], ["point with a noun", "この / その / あの / どの + noun"], ["point at a place", "ここ / そこ / あそこ / どこ (polite こちら)"], ["ask", "{何|なん}, だれ, どこの, いつ, いくら"], ["share or tell", "〜ね / 〜よ"], ["buy", "〜をください, 〜をお{願|ねが}いします, 〜はありますか"]])],
  ),
  // ---------------------------------------------------------------- Unit 3
  "a1-telling-time-1": table("The tricky hours", tbl("The hours", ["Time", "Reading", "Time", "Reading"], [["1:00", "いちじ", "7:00", "しちじ"], ["2:00", "にじ", "8:00", "はちじ"], ["3:00", "さんじ", "9:00", "くじ"], ["4:00", "よじ", "10:00", "じゅうじ"], ["5:00", "ごじ", "11:00", "じゅういちじ"], ["6:00", "ろくじ", "12:00", "じゅうにじ"]], "よじ, しちじ and くじ are the three to learn by heart.")),
  "a1-telling-time-2": table("Minutes", tbl("Minutes: ふん or ぷん", ["ぷん", "ふん"], [["{一分|いっぷん}", "{二分|にふん}"], ["{三分|さんぷん}", "{五分|ごふん}"], ["{四分|よんぷん}", "{七分|ななふん}"], ["{六分|ろっぷん}", "{九分|きゅうふん}"], ["{八分|はっぷん}", "{十五分|じゅうごふん}"], ["{十分|じゅっぷん}, {二十分|にじゅっぷん}", "{四十五分|よんじゅうごふん}"]], "{半|はん} = :30. {午前|ごぜん} and {午後|ごご} go before the time; ごろ after it.")),
  "a1-days-of-the-week": table("Seven days", tbl("The days of the week", ["Day", "Japanese", "Element"], [["Sunday", "{日曜日|にちようび}", "sun"], ["Monday", "{月曜日|げつようび}", "moon"], ["Tuesday", "{火曜日|かようび}", "fire"], ["Wednesday", "{水曜日|すいようび}", "water"], ["Thursday", "{木曜日|もくようび}", "wood"], ["Friday", "{金曜日|きんようび}", "metal, gold"], ["Saturday", "{土曜日|どようび}", "earth"]], "{何曜日|なんようび} asks the weekday; {何日|なんにち} asks the date.")),
  "a1-dates-1": table("Months are", tbl("The months", ["Month", "Reading", "Month", "Reading"], [["January", "いちがつ", "July", "しちがつ"], ["February", "にがつ", "August", "はちがつ"], ["March", "さんがつ", "September", "くがつ"], ["April", "しがつ", "October", "じゅうがつ"], ["May", "ごがつ", "November", "じゅういちがつ"], ["June", "ろくがつ", "December", "じゅうにがつ"]], "しがつ, しちがつ and くがつ: never よん, なな or きゅう.")),
  "a1-dates-2": table("The 1st to the 10th", tbl("Days of the month", ["Date", "Reading", "Date", "Reading"], [["1st", "ついたち", "6th", "むいか"], ["2nd", "ふつか", "7th", "なのか"], ["3rd", "みっか", "8th", "ようか"], ["4th", "よっか", "9th", "ここのか"], ["5th", "いつか", "10th", "とおか"], ["14th", "じゅうよっか", "20th", "はつか"], ["24th", "にじゅうよっか", "others", "number + にち"]], "Order: month, then day ({五月|ごがつ}{五日|いつか} = May 5th).")),
  "a1-practice-time-and-dates": table("Reading a schedule", tbl("Biggest first", ["Year", "Month", "Day", "Weekday", "Time"], [["2026{年|ねん}", "{五月|ごがつ}", "{十日|とおか}", "({土|ど})", "{午後|ごご}{二時|にじ}"]], "Saturday, May 10th, 2026, 2 p.m.: the opposite order to English.")),
  "a1-time-words": table("Yesterday, today", tbl("Last, this, next, every", ["", "Last", "This", "Next", "Every"], [["day", "{昨日|きのう}", "{今日|きょう}", "{明日|あした}", "{毎日|まいにち}"], ["week", "{先週|せんしゅう}", "{今週|こんしゅう}", "{来週|らいしゅう}", "{毎週|まいしゅう}"], ["month", "{先月|せんげつ}", "{今月|こんげつ}", "{来月|らいげつ}", "{毎月|まいつき}"], ["year", "{去年|きょねん}", "{今年|ことし}", "{来年|らいねん}", "{毎年|まいとし}"]], "Past with a noun: です → でした.")),
  "a1-kara-made": fix(
    table("X から Y まで", tbl("From and until", ["Pattern", "Example", "Meaning"], [["X から", "{九時|くじ}から", "from nine"], ["Y まで", "{五時|ごじ}まで", "until five"], ["X から Y まで", "{月曜日|げつようび}から{金曜日|きんようび}まで", "Monday to Friday"], ["{何時|なんじ}から / まで", "{何時|なんじ}までですか。", "until what time?"], ["いつから / まで", "いつからですか。", "from when?"]], "The particle always follows: never から{九時|くじ}.")),
    swap("Work is Monday to Friday.", Say("{仕事|しごと}は{月曜日|げつようび}から{金曜日|きんようび}までです。", "Work is Monday to Friday.", "から and まで each follow their day.")),
  ),
  "a1-years-and-seasons": table("Years", tbl("Years and seasons", ["", "Japanese", "Note"], [["last year", "{去年|きょねん}", ""], ["this year", "{今年|ことし}", "a reading you can't guess"], ["next year", "{来年|らいねん}", ""], ["spring", "{春|はる}", "March to May"], ["summer", "{夏|なつ}", "June to August"], ["fall", "{秋|あき}", "September to November"], ["winter", "{冬|ふゆ}", "December to February"]], "2026 is {令和|れいわ}{八年|はちねん} on official forms.")),
  "a1-durations": fix(
    table("Lengths of time", tbl("A point or a length?", ["Point in time", "Length of time"], [["{三時|さんじ} (3 o'clock)", "{三時間|さんじかん} (3 hours)"], ["{二月|にがつ} (February)", "{二|に}か{月|げつ} (2 months)"], ["{一日|ついたち} (the 1st)", "{一日|いちにち} (one day)"], ["", "{一週間|いっしゅうかん} (one week)"], ["{三時|さんじ}ごろ (around 3)", "{三時間|さんじかん}ぐらい (about 3 hours)"]], "How often: period + に + number of {回|かい}: {一週間|いっしゅうかん}に{二回|にかい}.")),
    swap("Your trip lasts two months", hear("{薬|くすり}は{一日|いちにち}に{三回|さんかい}です。", "Listen. How often is the medicine?", ["Three times a day", "Once every three days", "On the 3rd", "Three days a week"], "{一日|いちにち}に{三回|さんかい}: per day, three times.")),
    swap("about thirty minutes", hear("{会議|かいぎ}は{何時間|なんじかん}ですか。", "Listen. What is being asked?", ["How many hours is the meeting?", "What time is the meeting?", "How many times is the meeting?", "Until when is the meeting?"], "{何時間|なんじかん} asks a length; {何時|なんじ} asks a time.")),
    swap((e) => e.type === "fill-blank" && (e as { answer?: string }).answer === "{六週間|ろくしゅうかん}ぐらい", Say("コースは{三|さん}か{月|げつ}です。", "The course is three months.", "か makes it a length; {三月|さんがつ} would be March.")),
  ),
  "a1-practice-calendar": table("Opening hours", tbl("Reading a sign", ["Sign", "Reading", "Meaning"], [["{営業時間|えいぎょうじかん}", "えいぎょうじかん", "business hours"], ["10:00〜20:00", "{十時|じゅうじ}から{八時|はちじ}まで", "〜 = から ... まで"], ["{定休日|ていきゅうび}", "ていきゅうび", "regular day off"], ["({水|すい})", "{水曜日|すいようび}", "Wednesday"]], "In speech, turn 20{時|じ} into {午後|ごご}{八時|はちじ}.")),
  "a1-telling-time-1-unit-review": unitCheck(
    ["Eighteen new questions on all of Unit 3: hours and minutes, days, months and dates, time words, から and まで, years, seasons and how long and how often. Four are heard and three are said, then the writing task."],
    U03_CHECK,
    [tbl("Unit 3 at a glance", ["To", "Say"], [["ask the time", "{今|いま}、{何時|なんじ}ですか。"], ["give a date", "{四月|しがつ}{一日|ついたち}({月|げつ})"], ["say a range", "{九時|くじ}から{五時|ごじ}まで"], ["say past", "〜でした"], ["say around", "{三時|さんじ}ごろ / {二時間|にじかん}ぐらい"], ["say how often", "{一週間|いっしゅうかん}に{二回|にかい}"]])],
  ),
  // ---------------------------------------------------------------- Unit 4
  "a1-masu-verbs-1": table("に and へ", tbl("Going, coming, going home", ["Verb", "Meaning", "Example"], [["{行|い}きます", "go", "{学校|がっこう}に{行|い}きます。"], ["{来|き}ます", "come (toward the speaker)", "{日本|にほん}に{来|き}ます。"], ["{帰|かえ}ります", "go back home", "うちに{帰|かえ}ります。"], ["(へ for に)", "toward", "{学校|がっこう}へ{行|い}きます。 (へ is read え)"]], "The verb never changes for I, you or they.")),
  "a1-masu-verbs-2": table("The negative", tbl("ます and ません", ["Yes", "No", "Meaning"], [["{行|い}きます", "{行|い}きません", "go / don't go (or won't)"], ["{来|き}ます", "{来|き}ません", "come / don't come"], ["{帰|かえ}ります", "{帰|かえ}りません", "go home / don't go home"]], "No future tense: {明日|あした}{行|い}きます = I'll go tomorrow.")),
  "a1-masu-verbs-3": table("The past negative", tbl("The four polite forms", ["", "Now or later", "Past"], [["yes", "{行|い}きます", "{行|い}きました"], ["no", "{行|い}きません", "{行|い}きませんでした"]], "A past time word needs a past verb.")),
  "a1-the-particle-wo-1": fix(
    table("を marks", tbl("Who, what, do", ["Topic", "Object + を", "Verb"], [["{私|わたし}は", "パンを", "{食|た}べます。"], ["{田中|たなか}さんは", "コーヒーを", "{飲|の}みます。"], ["(dropped)", "{野菜|やさい}を", "{買|か}いました。"]], "を is read お and marks only the object.")),
    addItems(hear("{田中|たなか}さんは{肉|にく}を{食|た}べません。", "Listen. What doesn't Mr. Tanaka eat?", ["Meat", "Fish", "Vegetables", "Eggs"], "{肉|にく} = meat; ません = doesn't.")),
    swap(byEn("I drink [green tea]."), Say("{毎朝|まいあさ}、お{茶|ちゃ}を{飲|の}みます。", "I drink tea every morning.", "を marks what you drink.")),
  ),
  "a1-the-particle-wo-2": fix(
    table("Five more verbs", tbl("Verbs that take を", ["Verb", "Meaning", "Example"], [["{見|み}ます", "watch, see", "テレビを{見|み}ます。"], ["{読|よ}みます", "read", "{本|ほん}を{読|よ}みます。"], ["{聞|き}きます", "listen (also ask)", "{音楽|おんがく}を{聞|き}きます。"], ["{書|か}きます", "write", "{手紙|てがみ}を{書|か}きます。"], ["{話|はな}します", "speak", "{日本語|にほんご}を{話|はな}します。"], ["します", "do", "{何|なに}をしますか。"]], "{何|なに}を asks what; it is read なに before を.")),
    swap("How do you say \"I saw a movie\"?", hear("{昨日|きのう}、{音楽|おんがく}を{聞|き}きました。", "Listen. What did the speaker do yesterday?", ["Listened to music", "Watched a movie", "Read a book", "Wrote a letter"], "{聞|き}きました = listened.")),
    swap("A friend asks {何|なに}を{聞|き}きますか", hear("{毎日|まいにち}、{日本語|にほんご}を{話|はな}します。", "Listen. What does the speaker do every day?", ["Speaks Japanese", "Writes Japanese", "Reads Japanese", "Listens to Japanese"], "{話|はな}します = speak.")),
    swap((e) => e.type === "matching", Say("テレビはあまり{見|み}ません。", "I don't watch TV much.", "あまり + a negative verb.")),
    swap(byEn("My mother doesn't [watch TV]."), Say("{毎晩|まいばん}、{本|ほん}を{読|よ}みます。", "I read a book every night.", "Object + を, then the verb.")),
  ),
  "a1-the-particle-de-place": fix(
    table("で or に", tbl("で or に?", ["Verb type", "Particle", "Example"], [["movement (go, come, return)", "に", "{図書館|としょかん}に{行|い}きます。"], ["activity (eat, read, buy, study)", "で", "{図書館|としょかん}で{勉強|べんきょう}します。"]], "Never ✗ {図書館|としょかん}に{本|ほん}を{読|よ}みます.")),
    swap("I had lunch at a restaurant", hear("レストランで{昼|ひる}ご{飯|はん}を{食|た}べました。", "Listen. Where did the speaker eat lunch?", ["At a restaurant", "At home", "At the office", "At a café"], "Place + で for where it happened.")),
    swap(byEn("I watched a movie [at home]."), Say("{家|いえ}で{映画|えいが}を{見|み}ました。", "I watched a movie at home.", "An activity at a place: で.")),
  ),
  "a1-time-and-ni": fix(
    table("No に with relative", tbl("に or no に?", ["With に (fixed point)", "Without に (from now)"], [["{七時|しちじ}に", "{今日|きょう}, {明日|あした}, {昨日|きのう}"], ["{土曜日|どようび}に", "{今週|こんしゅう}, {来週|らいしゅう}, {先週|せんしゅう}"], ["{五月|ごがつ}{五日|いつか}に", "{来月|らいげつ}, {去年|きょねん}, {来年|らいねん}"], ["2026{年|ねん}に", "{毎日|まいにち}, {毎朝|まいあさ}, {朝|あさ}, {夜|よる}"]], "Safe order: time に, place で, object を, verb.")),
    swap(byEn("I'll buy it [on the 20th]."), hear("{明日|あした}は{七時|しちじ}に{起|お}きます。", "Listen. When will the speaker get up?", ["At seven tomorrow", "At seven today", "At one tomorrow", "Around seven every day"], "{明日|あした} with no に; {七時|しちじ}に with に.")),
    swap(byEn("The train leaves [at 8:15]."), Say("{何時|なんじ}に{寝|ね}ますか。", "What time do you go to bed?", "{何時|なんじ}に asks the clock time.")),
  ),
  "a1-daily-routine": fix(
    table("How often", tbl("How often", ["Word", "Meaning", "Verb"], [["いつも", "always", "ます"], ["よく", "often", "ます"], ["ときどき", "sometimes", "ます"], ["あまり", "not much", "ません only"], ["{全然|ぜんぜん}", "not at all", "ません only"]], "{肉|にく}はあまり{食|た}べません。 The object often takes は in a negative.")),
    swap(byEn("I [sometimes] take a day off work."), Say("{肉|にく}はあまり{食|た}べません。", "I don't eat much meat.", "あまり needs a negative verb.")),
  ),
  "a1-practice-my-day": table("A weekday", tbl("One sentence, four slots", ["Time", "Place", "Object", "Verb"], [["{七時半|しちじはん}に", "うちで", "{朝|あさ}ご{飯|はん}を", "{食|た}べます。"], ["{八時|はちじ}に", "{会社|かいしゃ}に", "", "{行|い}きます。"], ["{土曜日|どようび}に", "{渋谷|しぶや}で", "{映画|えいが}を", "{見|み}ました。"]], "それから links the steps; past days take ました.")),
  "a1-transport-de": fix(
    table("歩いて", tbl("How you get there", ["Means", "Japanese", "Example"], [["by train", "{電車|でんしゃ}で", "{電車|でんしゃ}で{行|い}きます。"], ["by bus", "バスで", "バスで{来|き}ました。"], ["by bicycle", "{自転車|じてんしゃ}で", "{自転車|じてんしゃ}で{帰|かえ}ります。"], ["on foot", "{歩|ある}いて (no で)", "{歩|ある}いて{行|い}きます。"], ["how?", "どうやって / {何|なに}で", "どうやって{来|き}ましたか。"]], "で for how, に for where to: {新幹線|しんかんせん}で{大阪|おおさか}に{行|い}きます。")),
    swap(byEn("My father goes to work [by car]."), hear("{東京|とうきょう}から{大阪|おおさか}まで{新幹線|しんかんせん}で{行|い}きます。", "Listen. How is the speaker traveling?", ["By bullet train, Tokyo to Osaka", "By plane, Tokyo to Osaka", "By bullet train, Osaka to Tokyo", "By car, Tokyo to Osaka"], "から = from, まで = to, で = by.")),
  ),
  "a1-the-particle-to-with": fix(
    table("一人で", tbl("と or で?", ["", "Particle", "Example"], [["with a person", "と", "{友|とも}だちと{行|い}きます。"], ["by a means", "で", "バスで{行|い}きます。"], ["alone", "{一人|ひとり}で", "{一人|ひとり}で{行|い}きます。"], ["the two of us", "{二人|ふたり}で", "{二人|ふたり}で{行|い}きました。"], ["with whom?", "だれと", "だれと{行|い}きますか。"]])),
    addItems(hear("{日曜日|にちようび}に{家族|かぞく}と{海|うみ}に{行|い}きます。", "Listen. Who is the speaker going with?", ["Their family", "A friend", "No one, alone", "A colleague"], "{家族|かぞく}と = with my family.")),
    swap(byEn("I watched a movie [with my older sister]."), Say("だれと{行|い}きますか。", "Who are you going with?", "だれ + と asks with whom.")),
  ),
  "a1-something-nothing": fix(
    table("何も, どこにも", tbl("Some- and no-", ["Question word", "+ か (some-)", "+ も + negative (no-)"], [["{何|なに}", "{何|なに}か (something)", "{何|なに}も〜ません (nothing)"], ["どこ", "どこか(に) (somewhere)", "どこにも〜ません (nowhere)"], ["だれ", "だれか (someone)", "だれも〜ません (no one)"]], "{何|なに}か{買|か}いましたか。— いいえ、{何|なに}も{買|か}いませんでした。")),
    swap(byEn("[No one] came to the office."), Say("いいえ、{何|なに}も{買|か}いませんでした。", "No, I didn't buy anything.", "か in the question, も in the negative answer.")),
  ),
  "a1-masu-verbs-1-unit-review": unitCheck(
    ["Eighteen new questions on all of Unit 4: ます, ません, ました and ませんでした, を, で, に, と, frequency words and {何|なに}か / {何|なに}も. Four are heard and three are said, then the writing task."],
    U04_CHECK,
    [tbl("Unit 4 at a glance", ["Particle", "Marks", "Example"], [["に", "where to; a clock time", "{七時|しちじ}に{会社|かいしゃ}に{行|い}きます。"], ["を", "the object", "パンを{食|た}べます。"], ["で", "where it happens; by what", "{家|いえ}で / {電車|でんしゃ}で"], ["と", "with whom", "{友|とも}だちと"], ["か / も", "some- / no-", "{何|なに}か / {何|なに}も〜ません"]])],
  ),
  // ---------------------------------------------------------------- Unit 5
  "a1-i-adjectives-1": fix(
    table("Adjective right before", tbl("Six い-adjectives", ["Adjective", "Meaning", "Before a noun"], [["{大|おお}きい", "big", "{大|おお}きい{家|いえ}"], ["{小|ちい}さい", "small", "{小|ちい}さい{部屋|へや}"], ["{高|たか}い", "expensive; tall, high", "{高|たか}い{時計|とけい}"], ["{安|やす}い", "cheap", "{安|やす}いコーヒー"], ["{新|あたら}しい", "new", "{新|あたら}しい{傘|かさ}"], ["{古|ふる}い", "old (things only)", "{古|ふる}いお{寺|てら}"]], "Nothing between: never {高|たか}いの{時計|とけい}.")),
    swap("What does このレストランは", hear("{大|おお}きいかばんを{買|か}いました。", "Listen. What did the speaker buy?", ["A big bag", "A small bag", "An expensive bag", "An old bag"], "{大|おお}きい = big, straight before the noun.")),
  ),
  "a1-i-adjectives-2": table("Not: くないです", tbl("Is and isn't", ["Adjective", "Is", "Isn't"], [["{高|たか}い", "{高|たか}いです", "{高|たか}くないです / {高|たか}くありません"], ["{大|おお}きい", "{大|おお}きいです", "{大|おお}きくないです"], ["いい", "いいです", "よくないです"], ["かっこいい", "かっこいいです", "かっこよくないです"]], "Never {高|たか}いじゃありません.")),
  "a1-i-adjectives-3": fix(
    table("Wasn't", tbl("Four forms of an い-adjective", ["", "Now", "Past"], [["yes", "{高|たか}いです", "{高|たか}かったです"], ["no", "{高|たか}くないです", "{高|たか}くなかったです"], ["いい yes", "いいです", "よかったです"], ["いい no", "よくないです", "よくなかったです"]], "Never {高|たか}いでした: です doesn't carry the tense.")),
    swap(byEn("Last week [wasn't busy]."), Say("{先週|せんしゅう}は{忙|いそが}しくなかったです。", "Last week wasn't busy.", "くない → くなかった.")),
  ),
  "a1-na-adjectives-1": fix(
    table("な before a noun", tbl("Three kinds of glue", ["Word type", "Before a noun", "Example"], [["い-adjective", "nothing", "{高|たか}い{時計|とけい}"], ["な-adjective", "な", "{静|しず}かな{町|まち}, きれいな{花|はな}"], ["noun", "の", "{日本|にほん}の{車|くるま}"]], "きれい and {有名|ゆうめい} end in an い sound but are な-adjectives.")),
    swap("a famous person", hear("{有名|ゆうめい}な{歌手|かしゅ}です。", "Listen. What does it mean?", ["She's a famous singer.", "She's a quiet singer.", "She's a pretty singer.", "She's a singer from a famous town."], "{有名|ゆうめい}な + noun: a famous ...")),
  ),
  "a1-na-adjectives-2": table("Was and wasn", tbl("い or な?", ["", "い-adjective ({高|たか}い)", "な-adjective ({静|しず}か)"], [["is", "{高|たか}いです", "{静|しず}かです"], ["isn't", "{高|たか}くないです", "{静|しず}かじゃありません"], ["was", "{高|たか}かったです", "{静|しず}かでした"], ["wasn't", "{高|たか}くなかったです", "{静|しず}かじゃありませんでした"]], "きれいじゃありません, never きれくないです.")),
  "a1-practice-describing": table("Choosing the right form", tbl("Words for places", ["い-adjectives", "Meaning", "な-adjectives", "Meaning"], [["{広|ひろ}い", "spacious", "にぎやか", "lively"], ["{狭|せま}い", "cramped", "{静|しず}か", "quiet"], ["{明|あか}るい", "bright", "{便利|べんり}", "convenient"], ["{暗|くら}い", "dark", "{不便|ふべん}", "inconvenient"], ["{近|ちか}い / {遠|とお}い", "near / far", "きれい", "pretty, clean"]])),
  "a1-totemo-amari": fix(
    table("あまり and 全然", tbl("How much?", ["Word", "Meaning", "Goes with", "Example"], [["とても", "very", "any form", "とても{静|しず}かです。"], ["{少|すこ}し / ちょっと", "a little", "any form (ちょっと softens a complaint)", "ちょっと{高|たか}いですね。"], ["あまり", "not very", "negative only", "あまり{高|たか}くないです。"], ["{全然|ぜんぜん}", "not at all", "negative only", "{全然|ぜんぜん}{難|むずか}しくなかったです。"]])),
    swap(byEn("My town is [very] pretty."), Say("あまり{高|たか}くないです。", "It's not very expensive.", "あまり needs a negative.")),
  ),
  "a1-donna-dou-ikaga": fix(
    table("どうですか", tbl("Asking opinions", ["Question", "Use", "Example"], [["どんな + noun", "what kind of", "どんな{町|まち}ですか。"], ["どうですか", "how is it?", "{日本|にほん}の{生活|せいかつ}はどうですか。"], ["どうでしたか", "how was it?", "{旅行|りょこう}はどうでしたか。"], ["いかがですか", "polite how; offering", "コーヒーはいかがですか。"]], "Accept: はい、いただきます。 Decline: いいえ、けっこうです。")),
  ),
  "a1-colors": fix(
    table("Color nouns", tbl("Colors", ["い-adjective", "Noun", "Meaning"], [["{白|しろ}い", "{白|しろ}", "white"], ["{黒|くろ}い", "{黒|くろ}", "black"], ["{赤|あか}い", "{赤|あか}", "red"], ["{青|あお}い", "{青|あお}", "blue (and traffic-light green)"], ["{黄色|きいろ}い", "{黄色|きいろ}", "yellow"], ["{茶色|ちゃいろ}い", "{茶色|ちゃいろ}", "brown"], ["", "{緑|みどり}, ピンク, {紫|むらさき}", "green, pink, purple: noun + の"]], "{赤|あか}い{車|くるま}, but {緑|みどり}のかばん. {何色|なにいろ}ですか asks the color.")),
    swap(byEn("This shirt is [not pink]."), Say("このシャツはピンクじゃありません。", "This shirt isn't pink.", "Color nouns take じゃありません.")),
  ),
  "a1-linking-adjectives": fix(
    table("な-adjectives and nouns: で", tbl("Linking with and", ["Word type", "Link", "Example"], [["い-adjective", "drop い + くて", "{安|やす}くておいしいです。"], ["いい", "よくて", "よくて{安|やす}いです。"], ["な-adjective", "+ で", "{静|しず}かできれいです。"], ["noun", "+ で", "{医者|いしゃ}で、{有名|ゆうめい}です。"]], "Only the last word carries the past: {安|やす}くておいしかったです。")),
    swap("Which sentence is correct?", Say("{安|やす}くておいしかったです。", "It was cheap and tasty.", "Only the last adjective takes the past.")),
  ),
  "a1-weather-feelings-body": fix(
    table("Weather", tbl("Hot and cold", ["", "Weather, air", "Things you touch"], [["hot", "{暑|あつ}い", "{熱|あつ}い"], ["cold", "{寒|さむ}い", "{冷|つめ}たい"], ["mild", "{暖|あたた}かい (warm), {涼|すず}しい (cool)", ""]], "Weather nouns take です: {雨|あめ}です, {晴|は}れです, {曇|くも}りです. It hurts: body part + が + {痛|いた}いです.")),
    swap(byEn("Tomorrow [it'll be rainy]."), hear("{明日|あした}は{雪|ゆき}です。", "Listen. What's the weather tomorrow?", ["Snow", "Rain", "Sunny", "Cloudy"], "{雪|ゆき} = snow.")),
    swap(byEn("My [stomach] hurts a little."), Say("ちょっと{頭|あたま}が{痛|いた}いです。", "I have a bit of a headache.", "Body part + が + {痛|いた}いです.")),
  ),
  "a1-i-adjectives-1-unit-review": unitCheck(
    ["Eighteen new questions on all of Unit 5: い- and な-adjectives in four forms, before nouns and linked, degree words, opinions, colors, weather and feelings. Four are heard and three are said, then the writing task."],
    U05_CHECK,
    [tbl("Unit 5 at a glance", ["", "い-adjective", "な-adjective"], [["is / isn't", "{高|たか}いです / {高|たか}くないです", "{静|しず}かです / {静|しず}かじゃありません"], ["was / wasn't", "{高|たか}かったです / {高|たか}くなかったです", "{静|しず}かでした / {静|しず}かじゃありませんでした"], ["before a noun", "{高|たか}い{店|みせ}", "{静|しず}かな{店|みせ}"], ["and", "{高|たか}くて", "{静|しず}かで"]])],
  ),
  // ---------------------------------------------------------------- Unit 6
  "a1-arimasu-imasu-1": table("います for people", tbl("あります or います?", ["", "あります", "います"], [["for", "things, plants, places", "people, animals, fish, insects"], ["there is", "コンビニがあります。", "{猫|ねこ}がいます。"], ["I have", "お{金|かね}がありません。", "{子|こ}どもがいます。"], ["what? who?", "{何|なに}がありますか。", "だれがいますか。"]], "が marks the new thing that exists.")),
  "a1-arimasu-imasu-2": table("X は place", tbl("New or known?", ["", "Pattern", "Example"], [["something new", "place に X が あります", "{部屋|へや}にテレビがあります。"], ["something known", "X は place に あります", "トイレは{二階|にかい}にあります。"], ["where is it?", "X は どこに ありますか", "{財布|さいふ}はどこにありますか。"]], "Existing is not an action: に, never で.")),
  "a1-position-words-1": table("中 and 外", tbl("On, under, in, outside", ["Word", "Meaning", "Example"], [["{上|うえ}", "on, above", "{机|つくえ}の{上|うえ}に"], ["{下|した}", "under, below", "いすの{下|した}に"], ["{中|なか}", "in, inside", "かばんの{中|なか}に"], ["{外|そと}", "outside", "{家|いえ}の{外|そと}に"]], "Thing + の + position + に: {机|つくえ}の{上|うえ}に{本|ほん}があります。")),
  "a1-position-words-2": table("隣, 横", tbl("Around something", ["Word", "Meaning", "Example"], [["{前|まえ}", "in front of", "{駅|えき}の{前|まえ}"], ["{後|うし}ろ", "behind", "{家|いえ}の{後|うし}ろ"], ["{右|みぎ} / {左|ひだり}", "right / left", "ドアの{右|みぎ}"], ["{隣|となり}", "next to (same kind)", "{銀行|ぎんこう}の{隣|となり}"], ["{横|よこ}", "beside", "ベッドの{横|よこ}"], ["{近|ちか}く", "near", "{駅|えき}の{近|ちか}く"], ["{間|あいだ}", "between", "{銀行|ぎんこう}と{本屋|ほんや}の{間|あいだ}"]])),
  "a1-practice-where-is-it": table("Finding lost things", tbl("Lost and found", ["You want to", "Say"], [["ask where it is", "{鍵|かぎ}はどこにありますか。"], ["ask where a pet is", "{猫|ねこ}はどこにいますか。"], ["suggest gently", "かばんの{中|なか}にありませんか。"], ["say you found it", "あ、ありました！"], ["add one more thing", "ランプもあります。"]])),
  "a1-around-town": table("Station exits", tbl("Directions and exits", ["Direction", "Japanese", "Exit"], [["east", "{東|ひがし}", "{東口|ひがしぐち}"], ["west", "{西|にし}", "{西口|にしぐち}"], ["south", "{南|みなみ}", "{南口|みなみぐち}"], ["north", "{北|きた}", "{北口|きたぐち}"]], "くち becomes ぐち after a direction. Lost? Ask at a {交番|こうばん} (police box).")),
  "a1-counters-1": table("Where the number goes", tbl("Native numbers", ["", "Reading", "", "Reading"], [["1", "{一|ひと}つ", "6", "{六|むっ}つ"], ["2", "{二|ふた}つ", "7", "{七|なな}つ"], ["3", "{三|みっ}つ", "8", "{八|やっ}つ"], ["4", "{四|よっ}つ", "9", "{九|ここの}つ"], ["5", "{五|いつ}つ", "10", "{十|とお}"]], "Noun + particle + number + verb: りんごを{三|みっ}つください。 How many? いくつ.")),
  "a1-counters-2": table("Flat things", tbl("People and flat things", ["", "People ({人|にん})", "Flat things ({枚|まい})"], [["1", "{一人|ひとり}", "{一枚|いちまい}"], ["2", "{二人|ふたり}", "{二枚|にまい}"], ["3", "{三人|さんにん}", "{三枚|さんまい}"], ["4", "{四人|よにん}", "{四枚|よんまい}"], ["how many?", "{何人|なんにん}", "{何枚|なんまい}"]], "Staff ask {何名様|なんめいさま}ですか; you answer {二人|ふたり}です。")),
  "a1-counters-3": table("冊 and 台", tbl("Counters that change sound", ["", "{本|ほん} long", "{匹|ひき} animals", "{冊|さつ} books", "{個|こ} small", "{台|だい} machines"], [["1", "いっぽん", "いっぴき", "いっさつ", "いっこ", "いちだい"], ["3", "さんぼん", "さんびき", "さんさつ", "さんこ", "さんだい"], ["6", "ろっぽん", "ろっぴき", "ろくさつ", "ろっこ", "ろくだい"], ["8", "はっぽん", "はっぴき", "はっさつ", "はっこ", "はちだい"], ["10", "じゅっぽん", "じゅっぴき", "じゅっさつ", "じゅっこ", "じゅうだい"], ["?", "なんぼん", "なんびき", "なんさつ", "なんこ", "なんだい"]], "{杯|はい} (cups) changes like {本|ほん}: いっぱい, さんばい.")),
  "a1-lists-and-limits": table("だけ: only", tbl("Lists and limits", ["Word", "Meaning", "Example"], [["と", "and (the whole list)", "パンと{牛乳|ぎゅうにゅう}を{買|か}いました。"], ["や〜など", "things like ...", "{本|ほん}やペンなどがあります。"], ["だけ", "only", "コーヒーだけ{飲|の}みました。"]], "だけ replaces が and を but keeps に and で.")),
  "a1-practice-counting": table("Shopping and ordering", tbl("Which counter?", ["Thing", "Counter", "Example"], [["most food, café orders", "{一|ひと}つ, {二|ふた}つ", "ケーキを{一|ひと}つ"], ["bottles, pens, umbrellas", "{本|ほん}", "{水|みず}を{二本|にほん}"], ["cups, bowls (amount)", "{杯|はい}", "もう{一杯|いっぱい}"], ["tickets, stamps, shirts", "{枚|まい}", "{切手|きって}を{三枚|さんまい}"], ["people", "{人|にん}", "{家族|かぞく}は{四人|よにん}"], ["about", "number + ぐらい", "{五十冊|ごじゅっさつ}ぐらい"]])),
  "a1-arimasu-imasu-1-unit-review": unitCheck(
    ["Eighteen new questions on all of Unit 6: あります and います, が and は, position words, places in town and counters. Four are heard and three are said, then the writing task."],
    U06_CHECK,
    [tbl("Unit 6 at a glance", ["To", "Say"], [["say there is", "{部屋|へや}にテレビがあります。 / {猫|ねこ}がいます。"], ["say where a known thing is", "トイレは{二階|にかい}にあります。"], ["give a position", "{机|つくえ}の{上|うえ}に, {駅|えき}の{前|まえ}に"], ["count", "{三|みっ}つ, {三人|さんにん}, {三枚|さんまい}, {三本|さんぼん}"], ["list", "と / や〜など / だけ"]])],
  ),
  // ---------------------------------------------------------------- Unit 7
  "a1-family-1": table("Words for your own", tbl("My family", ["Word", "Meaning"], [["{父|ちち}", "my father"], ["{母|はは}", "my mother"], ["{兄|あに} / {姉|あね}", "my older brother / sister"], ["{弟|おとうと} / {妹|いもうと}", "my younger brother / sister"], ["{両親|りょうしん}", "my parents"], ["{兄弟|きょうだい}", "siblings"]], "No さん on your own family. {四人家族|よにんかぞく}です = we're a family of four.")),
  "a1-family-2": table("Other people's family", tbl("My family or yours?", ["", "My own (to outsiders)", "Someone else's"], [["father", "{父|ちち}", "お{父|とう}さん"], ["mother", "{母|はは}", "お{母|かあ}さん"], ["older brother", "{兄|あに}", "お{兄|にい}さん"], ["older sister", "{姉|あね}", "お{姉|ねえ}さん"], ["younger brother", "{弟|おとうと}", "{弟|おとうと}さん"], ["younger sister", "{妹|いもうと}", "{妹|いもうと}さん"], ["family", "{家族|かぞく}", "ご{家族|かぞく}"]], "Ages: {一歳|いっさい}, {八歳|はっさい}, {十歳|じゅっさい}, {二十歳|はたち}. Polite question: おいくつですか。")),
  "a1-suki-kirai": table("大好き", tbl("Like and dislike", ["Meaning", "Japanese", "Note"], [["love", "〜が{大好|だいす}きです", "common, not too strong"], ["like", "〜が{好|す}きです", "が, never を"], ["don't really like", "あまり{好|す}きじゃありません", "the polite way"], ["dislike, hate", "〜が{嫌|きら}いです", "blunt; a な-adjective"], ["favorite ...", "{好|す}きな + noun", "{好|す}きな{食|た}べ{物|もの}"]])),
  "a1-jouzu-heta": table("Modesty", tbl("Skills", ["Word", "Meaning", "Use it about"], [["{上手|じょうず}", "good at", "others only"], ["{下手|へた}", "bad at", "anyone, often yourself"], ["{得意|とくい}", "strong point", "yourself too"], ["{苦手|にがて}", "weak point", "yourself too"], ["わかります", "understand", "yourself and others"]], "All take が for the skill: {料理|りょうり}が{得意|とくい}です。 Praised? いいえ、まだまだです。")),
  "a1-tai-want-to-1": table("Stem + たいです", tbl("Want to do", ["ます form", "Stem", "+ たいです"], [["{行|い}きます", "{行|い}き", "{行|い}きたいです"], ["{食|た}べます", "{食|た}べ", "{食|た}べたいです"], ["{飲|の}みます", "{飲|の}み", "{飲|の}みたいです"], ["します", "し", "したいです"], ["{来|き}ます", "{来|き}", "{来|き}たいです"]], "The object may take を or が; other particles stay.")),
  "a1-tai-want-to-2": table("たくないです", tbl("Four forms of たい", ["", "Now", "Past"], [["yes", "{行|い}きたいです", "{行|い}きたかったです"], ["no", "{行|い}きたくないです", "{行|い}きたくなかったです"]], "Never たいでした. With superiors, offer instead: コーヒーはいかがですか。")),
  "a1-hoshii": table("ほしい vs たい", tbl("A thing or an action?", ["You want", "Use", "Example"], [["a thing (noun)", "〜がほしいです", "{車|くるま}がほしいです。"], ["to do something", "stem + たいです", "{車|くるま}を{買|か}いたいです。"]], "Both change like い-adjectives and are for your own wishes.")),
  "a1-practice-likes-and-wants": table("Wishes", tbl("Words that take が", ["Word", "Example"], [["{好|す}き / {嫌|きら}い", "{妹|いもうと}は{猫|ねこ}が{好|す}きです。"], ["{上手|じょうず} / {下手|へた}", "{兄|あに}はサッカーが{上手|じょうず}です。"], ["{得意|とくい} / {苦手|にがて}", "{料理|りょうり}が{得意|とくい}です。"], ["わかります", "{英語|えいご}がわかります。"], ["ほしい", "{時計|とけい}がほしいです。"], ["たい (が or を)", "すしが{食|た}べたいです。"]], "たい and ほしい are for yourself; the rest work for anyone.")),
  "a1-masenka-invitations": table("Saying yes", tbl("Invite, accept, decline", ["", "Japanese"], [["invite", "{一緒|いっしょ}に{映画|えいが}を{見|み}ませんか。"], ["accept", "いいですね。 / ええ、ぜひ。"], ["decline softly", "すみません、{土曜日|どようび}はちょっと…。"], ["keep the door open", "また{今度|こんど}お{願|ねが}いします。"]], "ませんか invites; ますか only asks about plans.")),
  "a1-mashou-lets": table("ましょうか", tbl("Inviting, proposing, offering", ["Form", "Meaning", "Example"], [["〜ませんか", "would you like to?", "{見|み}ませんか。"], ["〜ましょう", "let's", "{見|み}ましょう。"], ["〜ましょうか (help)", "shall I?", "{荷物|にもつ}を{持|も}ちましょうか。"], ["〜ましょうか (plan)", "shall we?", "{何時|なんじ}に{会|あ}いましょうか。"]], "Meet a person: {友|とも}だちに{会|あ}います (に, not を).")),
  "a1-purpose-ni-iku": table("Noun + に", tbl("Going to do something", ["Purpose", "Pattern", "Example"], [["an action", "stem + に + {行|い}きます", "{映画|えいが}を{見|み}に{行|い}きます。"], ["a する-noun", "noun + に + {行|い}きます", "{買|か}い{物|もの}に{行|い}きます。"], ["a meal", "noun + に + {行|い}きます", "{昼|ひる}ご{飯|はん}に{行|い}きませんか。"], ["with a place", "place へ + purpose + {行|い}きます", "{図書館|としょかん}へ{本|ほん}を{借|か}りに{行|い}きます。"]], "Only with {行|い}きます, {来|き}ます and {帰|かえ}ります.")),
  "a1-family-1-unit-review": unitCheck(
    ["Eighteen new questions on all of Unit 7: family words, ages, {好|す}き and {上手|じょうず}, たい and ほしい, invitations and purpose. Four are heard and three are said, then the writing task."],
    U07_CHECK,
    [tbl("Unit 7 at a glance", ["To", "Say"], [["talk about family", "{母|はは} (mine) / お{母|かあ}さん (yours)"], ["say what you like", "〜が{好|す}きです"], ["say what you want", "〜がほしいです / stem + たいです"], ["invite", "〜ませんか"], ["suggest or offer", "〜ましょう / 〜ましょうか"], ["say why you go", "stem + に{行|い}きます"]])],
  ),
  // ---------------------------------------------------------------- Unit 8
  "a1-te-form-1": table("Group 2", tbl("Group 2 and the irregulars", ["ます form", "て-form", "Rule"], [["{食|た}べます", "{食|た}べて", "ます → て"], ["{見|み}ます", "{見|み}て", "ます → て"], ["{起|お}きます", "{起|お}きて", "ます → て"], ["{教|おし}えます", "{教|おし}えて", "ます → て"], ["します", "して", "irregular"], ["{来|き}ます", "{来|き}て", "irregular (read き)"]], "て-form + ください = please do.")),
  "a1-te-form-2": table("み, び, に", tbl("Group 1: って and んで", ["Stem ends in", "て-form", "Example"], [["い", "って", "{買|か}います → {買|か}って"], ["ち", "って", "{待|ま}ちます → {待|ま}って"], ["り", "って", "{帰|かえ}ります → {帰|かえ}って"], ["み", "んで", "{読|よ}みます → {読|よ}んで"], ["び", "んで", "{遊|あそ}びます → {遊|あそ}んで"], ["に", "んで", "{死|し}にます → {死|し}んで"]], "The small っ is a real beat: {待|ま}って is mat-te.")),
  "a1-te-form-3": table("し → して", tbl("The full group 1 chart", ["Stem ends in", "て-form", "Example"], [["い, ち, り", "って", "{買|か}って, {待|ま}って, {帰|かえ}って"], ["み, び, に", "んで", "{読|よ}んで, {遊|あそ}んで"], ["き", "いて", "{書|か}いて, {聞|き}いて"], ["ぎ", "いで", "{泳|およ}いで, {急|いそ}いで"], ["し", "して", "{話|はな}して, {貸|か}して"], ["{行|い}き (exception)", "って", "{行|い}って"]])),
  "a1-te-kudasai": table("ください vs", tbl("Which please?", ["Asking for", "Pattern", "Example"], [["a thing", "noun + をください", "{水|みず}をください。"], ["a thing or service (softer)", "noun + をお{願|ねが}いします", "{東京駅|とうきょうえき}までお{願|ねが}いします。"], ["an action", "て-form + ください", "ちょっと{待|ま}ってください。"]], "Never {待|ま}ってお{願|ねが}いします. Start with すみませんが to soften.")),
  "a1-practice-requests": table("In the classroom", tbl("Requests you'll hear and make", ["Where", "Request", "Meaning"], [["class", "{教科書|きょうかしょ}を{開|ひら}いてください。", "Open your textbook."], ["class", "もう{一度|いちど}{言|い}ってください。", "Say it once more."], ["shop", "{温|あたた}めてください。", "Please heat it up."], ["shop", "{袋|ふくろ}に{入|い}れてください。", "Please put it in a bag."], ["taxi", "ここで{止|と}めてください。", "Stop here, please."], ["taxi", "{次|つぎ}の{信号|しんごう}を{右|みぎ}に{曲|ま}がってください。", "Turn right at the next light."]])),
  "a1-te-iru-1": table("Actions in progress", tbl("ています", ["", "Form", "Example"], [["is doing", "ています", "テレビを{見|み}ています。"], ["isn't doing", "ていません", "{勉強|べんきょう}していません。"], ["was doing", "ていました", "{本|ほん}を{読|よ}んでいました。"], ["wasn't doing", "ていませんでした", "{寝|ね}ていませんでした。"]], "Plans use plain ます: {明日|あした}、{大阪|おおさか}に{行|い}きます。")),
  "a1-te-iru-2": table("知っています", tbl("States that continue", ["Verb (one moment)", "ています (the state)", "Meaning"], [["{住|す}みます", "{大阪|おおさか}に{住|す}んでいます", "I live in Osaka."], ["{結婚|けっこん}します", "{結婚|けっこん}しています", "I'm married."], ["{知|し}ります", "{知|し}っています", "I know."], ["{持|も}ちます", "{車|くるま}を{持|も}っています", "I have a car."], ["{働|はたら}きます", "{銀行|ぎんこう}で{働|はたら}いています", "I work at a bank."]], "I don't know: {知|し}りません, never {知|し}っていません.")),
  "a1-te-sequences": table("てから", tbl("And then, after", ["Pattern", "Meaning", "Example"], [["A て、B", "A and then B", "{起|お}きて、{顔|かお}を{洗|あら}います。"], ["A てから、B", "after A, B", "{宿題|しゅくだい}をしてから、テレビを{見|み}ます。"]], "Only the last verb carries the tense: 〜して、{見|み}ました。")),
  "a1-directions": table("Understanding the directions", tbl("Directions", ["Japanese", "Meaning"], [["まっすぐ{行|い}って", "go straight"], ["{角|かど}を{右|みぎ}に{曲|ま}がって", "turn right at the corner"], ["{橋|はし}を{渡|わた}って", "cross the bridge"], ["{二|ふた}つ{目|め}の{信号|しんごう}", "the second traffic light"], ["{左|ひだり}{側|がわ}にあります", "it's on the left side"]], "The place you pass takes を; the way you turn takes に.")),
  "a1-te-mo-ii": table("Answering yes", tbl("Permission", ["", "Japanese"], [["ask", "{写真|しゃしん}を{撮|と}ってもいいですか。"], ["yes", "はい、どうぞ。 / いいですよ。"], ["soft no", "すみません、ちょっと…。"], ["no (a rule)", "すみません、ここは{禁煙|きんえん}です。"], ["give permission", "{帰|かえ}ってもいいです。"]])),
  "a1-te-wa-ikenai": table("Saying no in", tbl("May I, must not", ["Pattern", "Meaning", "Who uses it"], [["てもいいですか", "may I?", "you, asking"], ["てもいいです", "you may", "teachers, bosses"], ["てはいけません", "you must not", "rules, parents, guidebooks"], ["すみません、ちょっと…", "sorry, that's difficult", "face to face"], ["{撮影禁止|さつえいきんし}", "no photography", "signs"]])),
  "a1-practice-rules-and-directions": table("House rules", tbl("Which て tool?", ["Pattern", "Job"], [["てください", "please do"], ["てもいいですか", "may I?"], ["てはいけません", "must not"], ["ています", "is doing; a lasting state"], ["て / てから", "and then / after"]])),
  "a1-te-form-1-unit-review": unitCheck(
    ["Eighteen new questions on all of Unit 8: て-forms of every group, requests, ている, sequences, directions, permission and rules. Four are heard and three are said, then the writing task."],
    U08_CHECK,
    [tbl("Unit 8 at a glance", ["Pattern", "Example"], [["て-form", "{食|た}べて, {待|ま}って, {読|よ}んで, {書|か}いて, {行|い}って"], ["てください", "ちょっと{待|ま}ってください。"], ["ています", "{雨|あめ}が{降|ふ}っています。"], ["て / てから", "{起|お}きて、{顔|かお}を{洗|あら}います。"], ["てもいいですか", "{座|すわ}ってもいいですか。"], ["てはいけません", "ここで{吸|す}ってはいけません。"]])],
  ),
  // ---------------------------------------------------------------- Unit 9
  "a1-comparisons-1": table("Which one?", tbl("Comparing two", ["", "Pattern", "Example"], [["A is more than B", "A は B より + adjective", "{電車|でんしゃ}はバスより{速|はや}いです。"], ["which of two?", "A と B とどちらが〜", "{肉|にく}と{魚|さかな}とどちらが{好|す}きですか。"], ["this one", "〜のほうが〜", "{魚|さかな}のほうが{好|す}きです。"], ["both", "どちらも〜", "どちらも{好|す}きです。"]], "The adjective never changes: より does the work.")),
  "a1-comparisons-2": table("Asking about the best", tbl("The most", ["", "Pattern", "Example"], [["the most in a group", "group の{中|なか}で X が{一番|いちばん}〜", "{果物|くだもの}の{中|なか}でりんごが{一番|いちばん}{好|す}きです。"], ["in a place or time", "place で〜{一番|いちばん}", "{日本|にほん}で{一番|いちばん}{高|たか}い{山|やま}"], ["which? (three or more)", "{何|なに} / だれ / どこ / いつ + が{一番|いちばん}", "いつが{一番|いちばん}{好|す}きですか。"], ["favorite", "{一番|いちばん}{好|す}きな + noun", "{一番|いちばん}{好|す}きな{食|た}べ{物|もの}"]])),
  "a1-because-and-but": table("But: が", tbl("Because and but", ["Word", "Position", "Example"], [["から", "after the reason", "{雨|あめ}ですから、{家|いえ}にいます。"], ["からです", "ends an answer to why", "{忙|いそが}しかったからです。"], ["が", "joins two sentences (but)", "{高|たか}いですが、おいしいです。"], ["けど", "the same, more casual", "{高|たか}いですけど、おいしいです。"], ["でも", "starts a new sentence", "でも、{時間|じかん}がありません。"]], "Why? どうして (everyday) or なぜ (formal).")),
  "a1-naru-become": table("Nouns + になります", tbl("Becoming", ["Word type", "Pattern", "Example"], [["い-adjective", "drop い + くなります", "{寒|さむ}くなりました。"], ["いい", "よくなります", "よくなりました。"], ["な-adjective", "+ になります", "{元気|げんき}になりました。"], ["noun", "+ になります", "{春|はる}になりました。"]], "Never {寒|さむ}いになりました. Dreams: {先生|せんせい}になりたいです。")),
  "a1-mou-mada": table("Not any more", tbl("もう and まだ", ["", "+ positive", "+ negative"], [["もう", "already: もう{食|た}べました。", "no longer: もう{吸|す}いません。"], ["まだ", "still: まだ{降|ふ}っています。", "not yet: まだ{食|た}べていません。"]], "Not yet? いいえ、まだです。 Never {食|た}べませんでした for not yet.")),
  "a1-practice-opinions": table("Choosing where to eat", tbl("Choose and explain", ["To", "Say"], [["compare two", "AよりBのほうが〜"], ["pick the best", "〜が{一番|いちばん}〜"], ["give a reason", "〜から、〜"], ["add a downside", "〜が、〜 / 〜けど、〜"], ["say what changed", "〜くなりました / 〜になりました"], ["suggest", "〜ましょう"]])),
  "a1-nai-form": table("Group 1", tbl("The ない form", ["Group", "ます form", "ない form"], [["2", "{食|た}べます", "{食|た}べない"], ["2", "{見|み}ます", "{見|み}ない"], ["1", "{書|か}きます", "{書|か}かない"], ["1", "{飲|の}みます", "{飲|の}まない"], ["1 (い + ます)", "{買|か}います", "{買|か}わない"], ["1", "{帰|かえ}ります", "{帰|かえ}らない"], ["irregular", "します / {来|き}ます", "しない / {来|こ}ない"], ["ある", "あります", "ない"]])),
  "a1-nai-de-kudasai": table("Signs, rules", tbl("Please don't, must not", ["Pattern", "Feels", "Example"], [["ないでください", "a polite request", "{触|さわ}らないでください。"], ["てはいけません", "a rule, stronger", "ここで{吸|す}ってはいけません。"], ["(kind) ないでください", "caring", "{無理|むり}しないでください。"]])),
  "a1-dictionary-form-1": table("Before doing", tbl("The dictionary form", ["Group", "ます form", "Dictionary form"], [["2", "{食|た}べます", "{食|た}べる"], ["1", "{書|か}きます", "{書|か}く"], ["1", "{待|ま}ちます", "{待|ま}つ"], ["1", "{買|か}います", "{買|か}う"], ["irregular", "します", "する"], ["irregular", "{来|き}ます", "{来|く}る"]], "Before doing: {寝|ね}る{前|まえ}に; before a noun: {食事|しょくじ}の{前|まえ}に.")),
  "a1-dictionary-form-2": table("Hobbies", tbl("Actions as nouns", ["Use", "Pattern", "Example"], [["can do", "dictionary form + ことができます", "{泳|およ}ぐことができます。"], ["hobby", "{趣味|しゅみ}は + dictionary form + ことです", "{趣味|しゅみ}は{映画|えいが}を{見|み}ることです。"], ["like doing", "dictionary form + のが{好|す}きです", "{料理|りょうり}を{作|つく}るのが{好|す}きです。"], ["good at doing", "dictionary form + のが{上手|じょうず}です", "{歌|うた}を{歌|うた}うのが{上手|じょうず}です。"]])),
  "a1-ta-form-ato-de": table("After doing", tbl("て → た, and before and after", ["て-form", "た form", "Meaning"], [["{食|た}べて", "{食|た}べた", "ate"], ["{書|か}いて", "{書|か}いた", "wrote"], ["{飲|の}んで", "{飲|の}んだ", "drank"], ["{行|い}って", "{行|い}った", "went"], ["して", "した", "did"]], "Before: dictionary form + {前|まえ}に. After: た form + {後|あと}で.")),
  "a1-nagara": table("Which action", tbl("Two things at once", ["Sentence", "Main action"], [["{音楽|おんがく}を{聞|き}きながら{勉強|べんきょう}します。", "studying"], ["{勉強|べんきょう}しながら{音楽|おんがく}を{聞|き}きます。", "listening to music"], ["{歩|ある}きながら{話|はな}しました。", "talking"]], "Stem + ながら; one person, two actions; the last verb is the main one.")),
  "a1-deshou": table("でしょう？ to check", tbl("でしょう", ["Before でしょう", "Example", "Meaning"], [["noun / な-adjective", "{明日|あした}は{雨|あめ}でしょう。", "It'll probably rain tomorrow."], ["い-adjective", "{寒|さむ}いでしょう。", "It'll probably be cold."], ["plain verb", "たぶん{来|こ}ないでしょう。", "He probably won't come."], ["rising でしょう？", "{疲|つか}れたでしょう？", "You must be tired, right?"]], "たぶん at the start makes the guess clearer.")),
  "a1-comparisons-1-unit-review": unitCheck(
    ["Eighteen new questions on all of Unit 9: comparisons, reasons and contrasts, なる, もう and まだ, and the ない, dictionary and た forms. Four are heard and three are said, then the writing task."],
    U09_CHECK,
    [tbl("Unit 9 at a glance", ["To", "Say"], [["compare", "A は B より〜 / のほうが / {一番|いちばん}"], ["give a reason", "〜から"], ["contrast", "〜が / けど / でも"], ["say what changed", "〜くなりました / 〜になりました"], ["ask not to", "〜ないでください"], ["before and after", "〜る{前|まえ}に / 〜た{後|あと}で"]])],
  ),
  // ---------------------------------------------------------------- Unit 10
  "a1-practice-particles": table("と, も, の", tbl("Which particle?", ["Particle", "Job", "Example"], [["は", "topic", "{私|わたし}は{学生|がくせい}です。"], ["が", "new subject; after question words; with ある, いる, {好|す}き", "だれが{来|き}ましたか。"], ["を", "object", "{本|ほん}を{読|よ}みます。"], ["に", "goal, time, place of being, person you meet", "{七時|しちじ}に{起|お}きます。"], ["で", "place of an action; means", "バスで{行|い}きます。"], ["と", "and (nouns); with", "{姉|あね}と{行|い}きました。"], ["も", "too (replaces は, が, を)", "{私|わたし}も{行|い}きます。"], ["の", "links nouns", "{兄|あに}の{車|くるま}"], ["から / まで", "from / until", "{九時|くじ}から{五時|ごじ}まで"], ["より", "than", "バスより{速|はや}い"]])),
  "a1-practice-verb-forms": table("Plain forms in use", tbl("Which form goes with which pattern?", ["Form", "Patterns", "Example"], [["ます stem", "たい, ながら, に{行|い}く", "{食|た}べたいです。"], ["て-form", "ください, ている, てもいい, てはいけない, てから", "{待|ま}ってください。"], ["ない form", "ないでください", "{忘|わす}れないでください。"], ["dictionary form", "{前|まえ}に, ことができる, のが{好|す}き", "{寝|ね}る{前|まえ}に"], ["た form", "{後|あと}で", "{食|た}べた{後|あと}で"]], "The pattern picks the form, not the English tense.")),
  "a1-practice-describing-comparing": table("Comparing, changing", tbl("Adjectives in every form", ["", "い-adjective", "な-adjective"], [["now", "{高|たか}いです", "{静|しず}かです"], ["not", "{高|たか}くないです", "{静|しず}かじゃありません"], ["past", "{高|たか}かったです", "{静|しず}かでした"], ["past, not", "{高|たか}くなかったです", "{静|しず}かじゃありませんでした"], ["before a noun", "{高|たか}い{店|みせ}", "{静|しず}かな{町|まち}"], ["linking", "{高|たか}くて", "{静|しず}かで"], ["becoming", "{高|たか}くなります", "{静|しず}かになります"]], "いい → よくない, よかった. Never {高|たか}いでした.")),
  "a1-practice-everyday-situations": table("At the station", tbl("What you hear and what you say", ["Where", "You hear", "You say"], [["restaurant", "{何名様|なんめいさま}ですか。", "{二人|ふたり}です。"], ["restaurant", "ご{注文|ちゅうもん}は？", "コーヒーを{二|ふた}つください。"], ["shop", "{袋|ふくろ}はいりますか。", "いいえ、{大丈夫|だいじょうぶ}です。"], ["shop", "", "カードで{払|はら}ってもいいですか。"], ["station", "", "{次|つぎ}の{電車|でんしゃ}は{何時|なんじ}ですか。"], ["street", "まっすぐ{行|い}ってください。", "すみません、{駅|えき}はどこですか。"]])),
  "a1-jlpt-n5-vocabulary-kanji": table("Word choice", tbl("Reading traps", ["Word", "Reading", "Trap"], [["{一日|ついたち}", "ついたち", "not いちにち (one day)"], ["{二十日|はつか}", "はつか", "special reading"], ["{大人|おとな}", "おとな", "special reading"], ["{六百|ろっぴゃく}", "ろっぴゃく", "sound change"], ["{四時|よじ}", "よじ", "not よんじ"], ["{一本|いっぽん}", "いっぽん", "small っ"], ["{学校|がっこう}", "がっこう", "not がこう"], ["{時計|とけい}", "とけい", "not とうけい"]])),
  "a1-jlpt-n5-grammar": table("Verb forms and the", tbl("The verb picks the particle", ["Verb", "Particle for the place or person", "Example"], [["いる / ある", "に", "{部屋|へや}に{猫|ねこ}がいます。"], ["{食|た}べる / {働|はたら}く / {遊|あそ}ぶ", "で", "{公園|こうえん}で{遊|あそ}びます。"], ["{行|い}く / {来|く}る / {帰|かえ}る", "に or へ", "{家|いえ}に{帰|かえ}ります。"], ["{会|あ}う", "に (the person)", "{友|とも}だちに{会|あ}います。"], ["ほしい / {好|す}き / わかる", "が", "{日本語|にほんご}がわかります。"]], "Clue words: {今|いま} → ています, {一緒|いっしょ}に → ませんか, たぶん → でしょう.")),
  "a1-jlpt-n5-reading": table("A notice and", tbl("Signal words in notes and notices", ["Word", "Meaning", "Watch for"], [["でも / が", "but", "a correction follows"], ["から〜まで", "from ... until", "hours and dates"], ["ことができます", "you can", "what is allowed"], ["ないでください", "please don't", "rules"], ["は{休|やす}みです", "is closed", "days off"], ["〜{行|い}き", "bound for", "schedules"]])),
  "a1-jlpt-n5-listening": table("Quick response", tbl("Set pairs", ["You hear", "You answer", "When"], [["{行|い}ってきます", "{行|い}ってらっしゃい", "someone leaves home"], ["ただいま", "お{帰|かえ}りなさい", "someone comes home"], ["お{先|さき}に{失礼|しつれい}します", "お{疲|つか}れさまでした", "a colleague leaves first"], ["ありがとうございます", "どういたしまして / いいえ", "thanks"], ["〜をください", "はい、どうぞ", "you hand it over"]], "The final decision counts: listen for でも, じゃ and ちょっと….")),
  "a1-final-challenge": table("Vocabulary and grammar", tbl("Mock test map", ["Part", "Where it was taught"], [["particles", "Units 1, 4 and 6; practice in this unit"], ["numbers, time, dates", "Units 1-3"], ["ます forms", "Unit 4"], ["adjectives", "Unit 5"], ["あります / います, counters", "Unit 6"], ["likes, wants, invitations", "Unit 7"], ["て-form patterns", "Unit 8"], ["comparisons, ない, dictionary and た forms", "Unit 9"]])),
  "a1-practice-particles-unit-review": unitCheck(
    ["Eighteen new questions on the whole Beginner level, in the style of the JLPT N5: particles, verb and adjective forms, readings, everyday phrases and set replies. Four are heard and three are said, then the writing task."],
    U10_CHECK,
    [tbl("Beginner at a glance", ["To", "Say"], [["place of an action / of being", "〜で〜ます / 〜に〜います"], ["please / may I / must not", "てください / てもいいですか / てはいけません"], ["before / after", "〜る{前|まえ}に / 〜た{後|あと}で"], ["not very", "あまり〜くないです"], ["compare", "A は B より〜 / {一番|いちばん}"], ["leaving / coming home", "{行|い}ってきます / ただいま"]])],
  ),
};
