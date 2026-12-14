// Synced from cheneygross-afk/lengo:src/lib/lessons/zhVideos.ts by scripts/sync-content.mjs -- edit it there, not here.
// The Chinese course's videos: real YouTube videos LINKED from each module
// page (thumbnail cards that open youtube.com), never embedded, downloaded
// or re-hosted, the same rule as jaVideos.ts and koVideos.ts.
//
// Every ID and title came from a YouTube search on 2026-12-06 and was
// checked against YouTube's oEmbed endpoint that day. Exam names and level
// codes are left out of the titles (no-CEFR rule for learner text). The
// Taiwan videos (Easy Mandarin, TEDx) use traditional characters on screen.
import type { LessonVideo } from "./lessonVideos";

export type ZhModulePath = "pinyin" | "a1" | "a2" | "b1" | "b2" | "c1" | "c2";

export const ZH_WATCH_INTRO: Record<ZhModulePath, string> = {
  pinyin: "Short lessons on the four tones and how pinyin sounds.",
  a1: "Slow, clear Mandarin for beginners: short stories with pictures.",
  a2: "Short stories and slow vlogs about everyday life, a little faster.",
  b1: "Street interviews and everyday conversations in natural Mandarin.",
  b2: "Long conversations and podcasts all in Chinese, on life in China.",
  c1: "Talks and podcasts for Chinese audiences on history, ideas and society.",
  c2: "Media made for native speakers: talks from mainland China and Taiwan.",
};

const YOYO = "Yoyo Chinese";
const CLICK = "Mandarin Click";
const LAZY = "Lazy Chinese";
const MC = "Mandarin Corner";
const EASY = "Easy Mandarin";
const TEA = "TeaTime Chinese 茶歇中文";
const YIXI = "一席 YiXi";

export const ZH_LEVEL_WATCH_VIDEOS: Record<ZhModulePath, LessonVideo[]> = {
  pinyin: [
    { videoId: "PgHelJXrBzM", title: "Pinyin Lesson 2: An Introduction to Tones", source: YOYO, topic: "language-tips" },
    { videoId: "14yLtFoI-d4", title: "Pinyin Lesson 3: The 1st and 2nd Tones", source: YOYO, topic: "language-tips" },
    { videoId: "taB08XWsuK0", title: "Pinyin Lesson 6: Tone Pairs, Part 1", source: YOYO, topic: "language-tips" },
    { videoId: "6eN8b7irhe0", title: "Pinyin Lesson 10: Finals, the \"a\" Sounds", source: YOYO, topic: "language-tips" },
    { videoId: "XZhCkaYSobg", title: "Practice Mandarin Tones with Chinese Numbers", source: YOYO, topic: "language-tips" },
    { videoId: "n_Cj3aOSI1w", title: "Master Chinese Tones: Pronunciation Training", source: "Grace Mandarin Chinese", topic: "language-tips" },
  ],
  a1: [
    { videoId: "KoWJ7YrCuf0", title: "我爱星期日 (I Love Sunday)", source: `${CLICK} · Slow Chinese Stories`, topic: "stories" },
    { videoId: "rbLlUXT72C4", title: "我的家 (My Home)", source: CLICK, topic: "stories" },
    { videoId: "_CMzfhsCYrA", title: "Self-introduction in Chinese", source: LAZY, topic: "stories" },
    { videoId: "_lynn2o5pf0", title: "Greeting and Self-Introduction", source: "Chinese Zero to Hero", topic: "language-tips" },
    { videoId: "l5eMUEGHv5Y", title: "Beginner Chinese Listening Practice: Real Life Chinese", source: "Chilling Chinese", topic: "daily-life" },
    { videoId: "OLEjHrXctkA", title: "Super Easy Chinese: I Like Being Alone… Sometimes", source: "Stickynote Chinese", topic: "stories" },
  ],
  a2: [
    { videoId: "wzNw1VVtGBo", title: "王医生 (Doctor Wang)", source: CLICK, topic: "stories" },
    { videoId: "ysSWaCguaQY", title: "新工作 (New Job)", source: CLICK, topic: "stories" },
    { videoId: "-aDCOpoEAx8", title: "英语考试 (English Exam)", source: CLICK, topic: "stories" },
    { videoId: "wBfyS-w3xkQ", title: "My daily routine: napping in China", source: LAZY, topic: "daily-life" },
    { videoId: "oLHfnK9IVZs", title: "Slow Chinese Vlog: What I Eat in a Day", source: "jiayouchinese", topic: "daily-life" },
    { videoId: "_ruair2VGnk", title: "Slow Chinese Vlog: What's in a Chinese Park?", source: "大大 Mandarin Chinese", topic: "culture-travel" },
    { videoId: "awNrju1X3zc", title: "Basic Conversation in Taiwan: Convenience Store", source: EASY, topic: "daily-life" },
  ],
  b1: [
    { videoId: "7lVXFWjJIjM", title: "Easy Mandarin 3: At the market", source: EASY, topic: "interviews" },
    { videoId: "Nx3DmOjue6Q", title: "Easy Mandarin 2: What do you like about Taiwan?", source: EASY, topic: "interviews" },
    { videoId: "94hlY3KiRjs", title: "Which Chinese Food Do You Hate the Most?", source: EASY, topic: "interviews" },
    { videoId: "Ao4DU5yfCco", title: "How Much Do Chinese Know About the World?", source: `${MC} · Street interview`, topic: "interviews" },
    { videoId: "7Pg424DukzY", title: "The reasons why I am so happy", source: LAZY, topic: "stories" },
    { videoId: "wYCxOtcUB3M", title: "Use the passive voice with 被, 叫, 让", source: "Chinese Zero to Hero", topic: "language-tips" },
    { videoId: "GFPOvOvFgQI", title: "像泡茶一样学中文 (Learn Chinese Like Making Tea)", source: "Chinese Daily Podcast", topic: "podcasts" },
  ],
  b2: [
    { videoId: "l6kBSvtuc_8", title: "American Talks About His Life in China", source: MC, topic: "interviews" },
    { videoId: "fAqs-YC8irc", title: "Are Chinese Workaholics? The 996 Work Culture", source: MC, topic: "interviews" },
    { videoId: "c3SXaIS1Hks", title: "Into the Wild… Shenzhen", source: MC, topic: "stories" },
    { videoId: "2emH5RxcrpU", title: "Washing Dishes", source: "ChinesePod", topic: "daily-life" },
    { videoId: "S8i7YwrSGRE", title: "另，另外，其他 (another)", source: "Chinese Zero to Hero", topic: "language-tips" },
  ],
  c1: [
    { videoId: "G2oPClnoJpg", title: "6 Cultural Aspects to Consider When Doing Business in China", source: MC, topic: "culture-travel" },
    { videoId: "b_d-Yf-Gzyw", title: "A Walk Around Hong Kong", source: MC, topic: "culture-travel" },
    { videoId: "8MjR_a11Ilc", title: "第101集：孙中山的一生（上）", source: TEA, topic: "podcasts" },
    { videoId: "i6e3QRbMoCQ", title: "第98集：项羽，英雄的悲剧", source: TEA, topic: "podcasts" },
    { videoId: "sc5J5VBxLCU", title: "第100集：今天的中国孩子们怎么了？", source: TEA, topic: "podcasts" },
  ],
  c2: [
    { videoId: "M9Rnyr86-rI", title: "黃曉丹：隨時間而來的真理", source: YIXI, topic: "news-ideas" },
    { videoId: "C-UBrnSjdLg", title: "吴翼：训练 AI 的目标和人类的真实目标", source: YIXI, topic: "news-ideas" },
    { videoId: "kh8HNI_3XVY", title: "徐腾：朕这个破班不上也罢", source: YIXI, topic: "culture-travel" },
    { videoId: "CJd1Qiz8QDQ", title: "興趣沒有目的地 (曾博恩)", source: "TEDx Talks · TEDxProvidenceUniversity", topic: "news-ideas" },
    { videoId: "mkrMgUXgvuM", title: "不要讓「擔心別人的看法」侷限了你的人生", source: "TEDx Talks · TEDxNCU", topic: "news-ideas" },
    { videoId: "z57qxy8tyy8", title: "改變從自己開始，活出自在的人生", source: "TEDx Talks · TEDxLinkou", topic: "news-ideas" },
  ],
};
