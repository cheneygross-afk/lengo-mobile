// Synced from cheneygross-afk/lengo:src/lib/lessons/lessonVideos.ts by scripts/sync-content.mjs -- edit it there, not here.
// Real, official videos LINKED from the course -- never embedded, downloaded,
// transcribed or re-hosted. Each entry is a title, a YouTube videoId (opened
// on youtube.com via videoUrlFor) and the channel that owns it in `source`
// ("Channel · Series/Level"). Only uploads from the channel that made the
// video, no third-party re-uploads or compilations. Each video appears once.
//
// Sources, roughly by level:
// - Dreaming Spanish (youtube.com/@DreamingSpanish): Superbeginner /
//   Beginner / Intermediate / Advanced playlists, plus its older Books and
//   TV Shows series.
// - Easy Spanish (youtube.com/@EasySpanish): Super Easy Spanish (slow,
//   subtitled beginner dialogues and city tours, A1-A2), the numbered street
//   interviews in Mexico City and Barcelona (B1-B2) and the Easy Spanish
//   Podcast (B2-C1).
// - Butterfly Spanish (beginner explanations), Spanish After Hours
//   (comprehensible-input vlogs and podcasts) and Español con Juan (Spain,
//   B2-C1 talks for learners).
// - Duolingo Spanish Podcast (youtube.com/@duolingo), B2.
// - BBC News Mundo (youtube.com/@BBCMundo): native explainers about the
//   Spanish language (C1) and science and history (C2).
//
// Two lists:
// - LESSON_VIDEOS: shown after one lesson ("Now watch this video"), only
//   where the video's topic plausibly matches the lesson -- a daily-routine
//   vlog after the reflexive-verbs lesson, a muy/mucho explainer after the
//   muy/mucho lesson, Rioplatense pronunciation after a voseo drill. Keyed by
//   the lesson's level and exact slug; `npm run check-content` fails if a
//   slug stops matching a lesson.
// - LEVEL_WATCH_VIDEOS: general listening videos at each level, listed on
//   the level page and grouped by `topic`.
// The pick leaves out videos built around provocative or dating-gossip
// premises and channel promotion. It also leaves out pregnancy or sexual
// themes, crime, murder, death, horror or scary thumbnails, explicit music,
// party politics, body-weight topics and clickbait titles (removed 2026-12-10
// at the owner's request after "So I Guess I'm Pregnant..." showed up).
import type { Lesson } from "./types";
import type { SpanishLevelPath } from "./levels";

// What a video is mostly about; the watch list groups videos by it.
export type VideoTopic =
  | "stories"
  | "daily-life"
  | "culture-travel"
  | "language-tips"
  | "interviews"
  | "podcasts"
  | "news-ideas";

// Set only when a video clearly features one variety of Spanish.
export type VideoVariety = "Spain" | "Latin America" | "Mexico" | "Argentina" | "Colombia";

export type LessonVideo = {
  videoId: string;
  title: string;
  source: string;
  topic?: VideoTopic;
  variety?: VideoVariety;
};

export const LESSON_VIDEOS: Partial<Record<Lesson["level"], Record<string, LessonVideo>>> = {
  "A1": {
    "a1r-word-web-house": { videoId: "KQ76zWZSmbg", title: "Easy Spanish Story: Renting an Apartment - Superbeginner Spanish", source: "Dreaming Spanish · Superbeginner", topic: "stories" },
    "adjective-agreement": { videoId: "Ibi4V1iVwzg", title: "COMPLETE BEGINNER Spanish: Guess the Color - Superbeginner Spanish", source: "Dreaming Spanish · Superbeginner", topic: "daily-life" },
    "a1r-word-web-family-people": { videoId: "jY5JMBCLBlk", title: "Alma's Family - Superbeginner Spanish", source: "Dreaming Spanish · Superbeginner", topic: "daily-life" },
    "a1r-word-web-food": { videoId: "49dp2lDULr8", title: "What We Eat and Drink: Spain vs Japan - Superbeginner Spanish", source: "Dreaming Spanish · Superbeginner", topic: "culture-travel" },
    "a1r-word-web-places": { videoId: "sgGpTomFMcU", title: "Exploring the Central Market in Kuala Lumpur - Superbeginner Spanish", source: "Dreaming Spanish · Superbeginner", topic: "culture-travel" },
    "possessives-prepositions": { videoId: "SGTsCaFuRn0", title: "Spanish for Complete Beginners: \"Where Is the Bathroom?”", source: "Dreaming Spanish · Superbeginner", topic: "stories" },
    "a1r-challenge-your-introduction": { videoId: "JsGQizTuPSo", title: "Introduce Yourself in Slow Spanish", source: "Easy Spanish · Super Easy Spanish", topic: "daily-life" },
  },
  "A2": {
    "at-the-restaurant-2": { videoId: "jDPGnj1DAg4", title: "Easy Spanish Story: The Coffee Shop - Superbeginner Spanish", source: "Dreaming Spanish · Superbeginner", topic: "stories" },
    "comparisons-superlatives-2": { videoId: "HUH85APB9PM", title: "Fast Things - Superbeginner Spanish", source: "Dreaming Spanish · Superbeginner", topic: "daily-life" },
    "comparisons-superlatives-1": { videoId: "rYAeNmqj2Y8", title: "What's Longer? - Superbeginner Spanish", source: "Dreaming Spanish · Superbeginner", topic: "daily-life" },
    "imperfect-tense-1": { videoId: "5YrrZ2RPmx4", title: "Andrea’s life: Then vs Now - Superbeginner Spanish", source: "Dreaming Spanish · Superbeginner", topic: "daily-life" },
    "a2r-word-web-body-routine": { videoId: "TvU1vLowwYk", title: "My Head - Superbeginner Spanish", source: "Dreaming Spanish · Superbeginner", topic: "daily-life" },
    "a2d-irregular-comparatives": { videoId: "OrszUmEdk4Y", title: "Guess who's older: Celebrity Edition - Superbeginner Spanish", source: "Dreaming Spanish · Superbeginner", topic: "interviews" },
    "reflexive-verbs-daily-routine-1": { videoId: "4tUEXGXmTng", title: "My Daily Routine - Superbeginner Spanish - Daily Life #43", source: "Dreaming Spanish · Superbeginner", topic: "daily-life" },
    "a2r-word-web-health": { videoId: "bXUbVKpDUcU", title: "Beginner Spanish Story: “What’s Wrong With Me, Doctor?”", source: "Dreaming Spanish · Beginner", topic: "stories" },
    "a2d-shopping-replace": { videoId: "jrRJQBB4oKs", title: "Beginner Spanish Story: “Broke at the Luxury Store”", source: "Dreaming Spanish · Beginner", topic: "stories" },
    "a2r-word-web-travel": { videoId: "pHT1baomLJk", title: "The Airport Nightmare: Spanish Comprehensible Input", source: "Dreaming Spanish · Beginner", topic: "stories" },
    "a2d-restaurant-ordering-pattern": { videoId: "KwwlRhFhF5I", title: "Spanish Story: \"Confused at Starbucks!\"", source: "Dreaming Spanish · Beginner", topic: "stories" },
    "at-the-restaurant-1": { videoId: "z3UN34gkWQw", title: "Dinner Date with Michelle in Easy Spanish - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "stories" },
    "a2g-muy-vs-mucho": { videoId: "LmGz2Hp34l0", title: "Learn to Use MUY and MUCHO in Spanish | Super Easy Spanish 103", source: "Easy Spanish · Super Easy Spanish", topic: "language-tips" },
    "preterite-regular-verbs-1": { videoId: "BVRBeWBFA5I", title: "80+ Past Tense Phrases that Spanish Beginners can Learn | Super Easy Spanish 112", source: "Easy Spanish · Super Easy Spanish", topic: "language-tips" },
    "preterite-vs-imperfect-1": { videoId: "tEgkJIazDqg", title: "Slow Spanish Conversation to Practise Past Tenses", source: "Easy Spanish · Super Easy Spanish", topic: "daily-life" },
    "a2r-mission-comparing-apartments": { videoId: "Tf0VsnEzRKo", title: "Slow Spanish Conversation About Finding an Apartment", source: "Easy Spanish · Super Easy Spanish", topic: "daily-life" },
    "a2d-story-cloze-market-day": { videoId: "gUGPeMAFZtA", title: "Grocery Shopping in Slow Spanish | Super Easy Spanish 93", source: "Easy Spanish · Super Easy Spanish", topic: "daily-life" },
    "a2r-dialogue-weekend": { videoId: "b5Y1GXIhuNY", title: "How Do Barcelona Locals Spend Their Weekends? | Easy Spanish 358", source: "Easy Spanish · Street Interviews", topic: "interviews", variety: "Spain" },
  },
  "B1": {
    "b1r-word-web-kitchen": { videoId: "gUFFliB-D0w", title: "Making Arepas With Natalia - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "daily-life", variety: "Colombia" },
    "b1r-mission-recipe": { videoId: "aZnXBVrpeq0", title: "How to Fry an Egg - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "daily-life" },
    "b1r-word-web-nature": { videoId: "BmXtYhRkAa8", title: "How do bees make honey? - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "news-ideas" },
    "b1r-word-web-city": { videoId: "QAVrAh3fFxo", title: "Why Spanish Cities Are Better than American Cities - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "culture-travel", variety: "Spain" },
    "b1r-word-web-money": { videoId: "NNwIcU2a2sE", title: "How I’ve Traveled the World on a Budget - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "culture-travel" },
    "b1d-cuento-receta": { videoId: "XsQT0DygbJg", title: "Making a Traditional Spanish Omelette | Super Easy Spanish 113", source: "Easy Spanish · Super Easy Spanish", topic: "daily-life", variety: "Spain" },
    "b1d-circuito-irregulares-seis": { videoId: "v2CLNdYAlRQ", title: "Learn All 10 Irregular Subjunctive Verbs in Spanish | Super Easy Spanish 94", source: "Easy Spanish · Super Easy Spanish", topic: "language-tips" },
    "b1g-periphrases-gerund": { videoId: "o3KMJLxjdoM", title: "Learn to Say How Long You've Been Learning Spanish! | Super Easy Spanish 97", source: "Easy Spanish · Super Easy Spanish", topic: "language-tips" },
    "b1r-word-web-education": { videoId: "mkfaM6Psv8c", title: "What Was Your Favourite Subject at School? | Easy Spanish 352", source: "Easy Spanish · Street Interviews", topic: "interviews" },
    "b1r-tema-convivencia-vecinos": { videoId: "f7Xo3abyf60", title: "Do Barcelona Locals Get On With their Neighbors? | Easy Spanish 385", source: "Easy Spanish · Street Interviews", topic: "interviews", variety: "Spain" },
  },
  "B2": {
    "b2r-word-web-politics": { videoId: "TQo9e2goouc", title: "Differences between US and Spanish elections - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "news-ideas" },
    "b2r-word-web-debate": { videoId: "XQFdw1Fp4dQ", title: "Debate: Should we tax sugary drinks? - Advanced Spanish", source: "Dreaming Spanish · Advanced", topic: "interviews" },
    "b2r-word-web-technology-ai": { videoId: "Tp_EZBYavWE", title: "Passwords - Advanced Spanish - Random Topics #14", source: "Dreaming Spanish · Advanced", topic: "news-ideas" },
    "hypothetical-si-clauses-1": { videoId: "U7QzkBdF4Qs", title: "If You Learn Spanish... Watch This! (1st + 2nd Conditionals) | Super Easy Spanish 102", source: "Easy Spanish · Super Easy Spanish", topic: "language-tips" },
    "b2r-dialogue-regrets": { videoId: "ZDEwvFUuugM", title: "Express Your Regrets in Spanish (3rd Conditional) | Super Easy Spanish 104", source: "Easy Spanish · Super Easy Spanish", topic: "language-tips" },
    "advanced-connectors-1": { videoId: "C8RMyS-wU1c", title: "11 Connecting Words to Build Complex Sentences in Spanish | Super Easy Spanish 85", source: "Easy Spanish · Super Easy Spanish", topic: "language-tips" },
  },
  "C1": {
    "c1r-mission-market-shopping": { videoId: "TiHikPlDXr8", title: "US vs Spain vs Colombia: How Much Do Groceries Cost? - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "culture-travel" },
    "formal-informal-register-1": { videoId: "49ntvrDU_Sw", title: "Please stop saying this in Spanish. It's rude.", source: "Dreaming Spanish · Intermediate", topic: "language-tips" },
    "voseo-part-1-1": { videoId: "gm_I3-N8QmE", title: "Why Does Argentinian Spanish Sound So Different?", source: "Dreaming Spanish · Intermediate", topic: "language-tips", variety: "Argentina" },
    "neutral-vs-colloquial-1": { videoId: "LqBcmoji6H4", title: "Why You Will Never Learn \"Neutral Spanish\"", source: "Dreaming Spanish · Intermediate", topic: "language-tips" },
    "c1r-contrast-voseo-varieties": { videoId: "TbOKPDqF4zI", title: "Spanish Differences: Spain vs Mexico vs Argentina", source: "Dreaming Spanish · Intermediate", topic: "language-tips" },
    "c1r-contrast-cool-and-slang": { videoId: "wl201Cg2JDg", title: "Colombian vs Argentinian SLANG (Part 1) - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "language-tips" },
    "c1r-word-web-everyday-objects": { videoId: "luY7GVHg0I8", title: "Mexico vs Colombia: Guess the meaning! - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "language-tips" },
    "voseo-part-2-1": { videoId: "lHsQ24y5eoA", title: "Can Mexicans understand Argentinians? - Advanced Spanish", source: "Dreaming Spanish · Advanced", topic: "language-tips" },
    "el-voseo-drill-1": { videoId: "obfMLsimdy8", title: "¿Por qué argentinos y uruguayos pronuncian la LL distinto a los demás hispanohablantes?", source: "BBC News Mundo · Native media", topic: "language-tips", variety: "Argentina" },
    "el-voseo-drill-2": { videoId: "vKZORaPtQYo", title: "¿De dónde viene la palabra \"che\"?", source: "BBC News Mundo · Native media", topic: "language-tips", variety: "Argentina" },
    "c1r-spiral-regional-register": { videoId: "i5v5RGhC67U", title: "Latinoamericanos intentan pronunciar la Z y la C como en España", source: "BBC News Mundo · Native media", topic: "language-tips" },
  },
  "C2": {
    "c2r-humor-regional-styles": { videoId: "oWDYCzZbaSc", title: "Reacting to HILARIOUS Argentinian TV ads - Advanced Spanish", source: "Dreaming Spanish · Advanced", topic: "culture-travel", variety: "Argentina" },
    "c1c2-vocabulary-practice-12": { videoId: "SON0H-nAbZw", title: "El curioso origen de 5 palabras griegas que usamos en español", source: "BBC News Mundo · Native media", topic: "language-tips" },
  },
  "C1/C2": {
    "music-dance-regional-identity-1": { videoId: "6Vqr8pjH_5Q", title: "Can Spanish Speakers Understand Rosalía?", source: "Dreaming Spanish · Intermediate", topic: "language-tips", variety: "Spain" },
  },
};

export const LEVEL_WATCH_VIDEOS: Partial<Record<SpanishLevelPath, LessonVideo[]>> = {
  a1: [
    { videoId: "AI997gnz-1U", title: "Spanish Stories for Complete Beginners (1 Hour Compilation)", source: "Dreaming Spanish · Superbeginner", topic: "stories" },
    { videoId: "sOduX-pwufc", title: "Spanish Movie for Complete Beginners: \"A Horrible Hotel\"", source: "Dreaming Spanish · Superbeginner", topic: "stories" },
    { videoId: "-BJfyi_PS50", title: "Beginner Spanish: “Nightmare at the Bank”", source: "Dreaming Spanish · Superbeginner", topic: "stories" },
    { videoId: "FD3cN1rUOYo", title: "Beginner Spanish: \"The Shoe Store\" (Comprehensible Input)", source: "Dreaming Spanish · Superbeginner", topic: "stories" },
    { videoId: "p5ZHNWifka4", title: "Spanish for Beginners: \"Lost in NYC\" (Comprehensible Input)", source: "Dreaming Spanish · Superbeginner", topic: "stories" },
    { videoId: "_raLMEnUGbI", title: "Beginner Spanish Story: \"The Chocolate Cake”", source: "Dreaming Spanish · Superbeginner", topic: "stories" },
    { videoId: "relDmMP55wM", title: "Spanish Story for Beginners: \"The Christmas Gift”", source: "Dreaming Spanish · Superbeginner", topic: "stories" },
    { videoId: "hr8nHuFCQ2s", title: "Easiest Spanish Story You’ll Ever See - Superbeginner Spanish", source: "Dreaming Spanish · Superbeginner", topic: "stories" },
    { videoId: "3z5zt4duxFU", title: "Can You Understand This Video? - Superbeginner Spanish", source: "Dreaming Spanish · Superbeginner", topic: "daily-life" },
    { videoId: "bHsJMDhroiA", title: "\"Movie Night\" - A Spanish Story for Beginners", source: "Dreaming Spanish · Superbeginner", topic: "stories" },
    { videoId: "iUdr4TKO65E", title: "The 30th Birthday Party - Easy Spanish Story for Beginners", source: "Dreaming Spanish · Superbeginner", topic: "stories" },
    { videoId: "QkbiqHmFnXQ", title: "Want to Learn Spanish? Start With This Story!", source: "Dreaming Spanish · Superbeginner", topic: "stories" },
    { videoId: "m77OOFdnLfE", title: "My First Driving Lesson - Spanish Comprehensible Input", source: "Dreaming Spanish · Superbeginner", topic: "stories" },
    { videoId: "5zUgZA6_YoU", title: "Level 0 Spanish: \"The Perfect Arepa\" - Superbeginner Spanish", source: "Dreaming Spanish · Superbeginner", topic: "stories" },
    { videoId: "NdQWyeqN-R8", title: "Learn Spanish With This Funny Story! - Superbeginner Spanish", source: "Dreaming Spanish · Superbeginner", topic: "stories" },
    { videoId: "NyT5S_PQfpc", title: "LEARN SPANISH With This Comprehensible Input Story - Superbeginner Spanish", source: "Dreaming Spanish · Superbeginner", topic: "stories" },
    { videoId: "5JqCG5mKt38", title: "Meet Calcetin, Andrea’s old friend - Superbeginner Spanish", source: "Dreaming Spanish · Superbeginner", topic: "stories" },
    { videoId: "IpD2dWWU2XM", title: "Super Easy Spanish: Playing “Where’s Waldo?” - Superbeginner Spanish", source: "Dreaming Spanish · Superbeginner", topic: "daily-life" },
    { videoId: "gjOdUIpyus0", title: "My ideal life - Superbeginner Spanish", source: "Dreaming Spanish · Superbeginner", topic: "daily-life" },
    { videoId: "aelWcJxodNw", title: "Spanish Story: A smart idea for an even smarter monkey - Superbeginner Spanish", source: "Dreaming Spanish · Superbeginner", topic: "stories" },
    { videoId: "3G5dIfIrQAE", title: "The TRUTH about LIVING ALONE - Superbeginner Spanish", source: "Dreaming Spanish · Superbeginner", topic: "daily-life" },
    { videoId: "Iup1-H1ryes", title: "Polite and Impolite in Spain - Superbeginner Spanish - Spanish Culture #28", source: "Dreaming Spanish · Superbeginner", topic: "culture-travel", variety: "Spain" },
    { videoId: "K-RE7L1pyQs", title: "The man who stopped everyone - Superbeginner Spanish", source: "Dreaming Spanish · Superbeginner", topic: "stories" },
    { videoId: "oYBl3CcVmZ4", title: "Breakfast in Slow Spanish | Super Easy Spanish 105", source: "Easy Spanish · Super Easy Spanish", topic: "daily-life" },
    { videoId: "sQND3WdnIjg", title: "At the university | Super Easy Spanish 1", source: "Easy Spanish · Super Easy Spanish", topic: "daily-life" },
    { videoId: "F-hu-kxZ-xc", title: "At the library | Super Easy Spanish 2", source: "Easy Spanish · Super Easy Spanish", topic: "daily-life" },
    { videoId: "82nmyWfWBYg", title: "What's in my bag? | Super Easy Spanish 3", source: "Easy Spanish · Super Easy Spanish", topic: "daily-life" },
    { videoId: "4p4L31m8LXQ", title: "The Food Shop in Slow Spanish", source: "Easy Spanish · Super Easy Spanish", topic: "daily-life" },
    { videoId: "tFGq5P7Z69Q", title: "12 Minute Conversation in Slow Spanish", source: "Easy Spanish · Super Easy Spanish", topic: "daily-life" },
    { videoId: "2wlMlDON1rg", title: "11 Minute Slow Spanish Conversation about Hobbies", source: "Easy Spanish · Super Easy Spanish", topic: "daily-life" },
    { videoId: "6_5FnCLLYoA", title: "Learn Spanish in 35 minutes: The 100+ everyday Spanish sentences you need to know!", source: "Butterfly Spanish · Beginner", topic: "language-tips" },
    { videoId: "TfNAo3OWXkI", title: "EASY SPANISH LISTENING PRACTICE, Spanish Book Reading", source: "Spanish After Hours · Beginner Spanish", topic: "stories" },
  ],
  a2: [
    { videoId: "LEVK4X6jqT8", title: "Spanish for Beginners: 1 Hour of Funny Scenes (Compilation)", source: "Dreaming Spanish · Beginner", topic: "stories" },
    { videoId: "Y9GdBSsllWA", title: "1 Hour Spanish Compilation: Our Best Beginner Travel Vlogs!", source: "Dreaming Spanish · Beginner", topic: "culture-travel" },
    { videoId: "KTnxevIcYSA", title: "\"Meet My Boyfriend\" | Spanish for Beginners", source: "Dreaming Spanish · Beginner", topic: "stories" },
    { videoId: "N0v2qauFV6s", title: "Spanish for Beginners | Little Red Riding Hood But She's Colombian", source: "Dreaming Spanish · Beginner", topic: "stories", variety: "Colombia" },
    { videoId: "0-Y0ayj9F-w", title: "Spanish for Beginners: A New Girl in the Office", source: "Dreaming Spanish · Beginner", topic: "stories" },
    { videoId: "5-_Aog7Jsjk", title: "Beginner Spanish Story: \"Becoming Kendall”", source: "Dreaming Spanish · Beginner", topic: "stories" },
    { videoId: "fdyEWiPFS-I", title: "Beginner Spanish Story: \"Clueless at Harvard”", source: "Dreaming Spanish · Beginner", topic: "stories" },
    { videoId: "b4ALAtrJVuw", title: "Learn Spanish With This Terrible Babysitter", source: "Dreaming Spanish · Beginner", topic: "stories" },
    { videoId: "L71UG68wRMI", title: "Can You Understand This Spanish Story? (Level: Easy)", source: "Dreaming Spanish · Beginner", topic: "stories" },
    { videoId: "PqiOLBvjMyw", title: "Beginner Spanish: Rating Korean Street Food", source: "Dreaming Spanish · Beginner", topic: "culture-travel" },
    { videoId: "76_kYx7s6pI", title: "Hilarious Spanish Story for Beginners: The Job Interview", source: "Dreaming Spanish · Beginner", topic: "stories" },
    { videoId: "_Fn7_qP9vlc", title: "I'm in Japan! (Spanish for Beginners)", source: "Dreaming Spanish · Beginner", topic: "culture-travel" },
    { videoId: "5EIlaOWF5fw", title: "Spanish for Beginners: How to Survive a Long Flight", source: "Dreaming Spanish · Beginner", topic: "daily-life" },
    { videoId: "xVS2GLMgh8I", title: "Let Me Tell You About Tourists in Latin America... - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "culture-travel", variety: "Latin America" },
    { videoId: "S6lF6yThw54", title: "Best Beaches to Visit in Spain THIS SUMMER - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "culture-travel", variety: "Spain" },
    { videoId: "SLgVwNulYhc", title: "Beginner Spanish Story: \"I Can't Go to School!”", source: "Dreaming Spanish · Beginner", topic: "stories" },
    { videoId: "kvBrWssATAc", title: "Beginner Spanish Story: “Crazy at the Pharmacy”", source: "Dreaming Spanish · Beginner", topic: "stories" },
    { videoId: "aVROKKwcQL8", title: "Spanish Story for Beginners: \"The Fortune Teller\"", source: "Dreaming Spanish · Beginner", topic: "stories" },
    { videoId: "R3_v_pADArQ", title: "Beginner Spanish Story: \"The Engagement Ring\"", source: "Dreaming Spanish · Beginner", topic: "stories" },
    { videoId: "bKiQkIqMFnA", title: "The Makeover - Spanish Story for Beginners (Comprehensible Input)", source: "Dreaming Spanish · Beginner", topic: "stories" },
    { videoId: "3_9sn6AERDM", title: "Colombian Girl Reacts To DNA Test Results - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "daily-life" },
    { videoId: "sypG8LmcDvI", title: "THIS Will Happen When You Travel to Spain - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "culture-travel", variety: "Spain" },
    { videoId: "C_Yj822xE-o", title: "What If Colombia Didn’t Exist? - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "culture-travel", variety: "Colombia" },
    { videoId: "A7diU_Sj1go", title: "Spanish Words You Didn’t Realize You Knew! - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "language-tips" },
    { videoId: "LgJ3UGrdt1k", title: "Spanish Man Does Laundry - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "daily-life", variety: "Spain" },
    { videoId: "bUImA2SXaZY", title: "Top 5 Latin American Destinations for an All-Inclusive Vacation - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "culture-travel", variety: "Latin America" },
    { videoId: "jrbaw0aYmrc", title: "If People Spoke Spanish Like Duolingo - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "language-tips" },
    { videoId: "kI3PuL07a5Q", title: "Learn Spanish While Going on a Safari! - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "culture-travel" },
    { videoId: "RBMkZlAeTTQ", title: "Colombian Girl REACTS to Japanese Snacks - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "culture-travel" },
    { videoId: "BrT7qDT56SQ", title: "My TOP 5 COLOMBIAN Snacks! - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "culture-travel", variety: "Colombia" },
    { videoId: "vze5FzNpPsQ", title: "8 Essential Tips to Stay Consistent in 2025 - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "language-tips" },
    { videoId: "H2yxSYUEkEc", title: "Watch THIS Before You Drive in Spain - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "culture-travel", variety: "Spain" },
    { videoId: "M4CdEs1w6S4", title: "Why Does Spanish Have This Strange Letter? - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "language-tips" },
    { videoId: "7x4anDYN_3c", title: "5 Things You Should NEVER Do In Argentina - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "culture-travel", variety: "Argentina" },
    { videoId: "7NWGJp-ghPo", title: "Can an Argentinian Girl Guess the US State? - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "interviews", variety: "Argentina" },
    { videoId: "7Iu19NxSe3w", title: "Can You Survive a Day in Colombia on Just $10? - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "culture-travel", variety: "Colombia" },
    { videoId: "bCPU7lfV9TI", title: "Argentinian Girl Shows You Around Morocco! - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "culture-travel" },
    { videoId: "92PMSjsf3Ss", title: "Does My Colombian Boyfriend Really Know Me? - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "daily-life" },
    { videoId: "dMpaxy9RSPM", title: "Spanish For Beginners: Trying the Weirdest Ice Cream Flavors! - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "culture-travel" },
    { videoId: "gjvW-mjbn6c", title: "People Really Speak SPANISH in These Countries?! - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "culture-travel" },
    { videoId: "69GMzS27FH4", title: "Learn Spanish With This Fun Game! - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "daily-life" },
    { videoId: "9LkjKEpvEmE", title: "Top 5 Spanish-Speaking Countries to Visit (That Are Not Mexico) - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "culture-travel", variety: "Latin America" },
    { videoId: "BUVgxjrLGvc", title: "EASY SPANISH VLOG: Beach day in Cancun! - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "culture-travel", variety: "Mexico" },
    { videoId: "ZbMhKu271-0", title: "Not-My-Arms Challenge with Andrea - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "daily-life" },
    { videoId: "epRoztxFC8k", title: "Argentinian Girl Shows You Around Portugal! - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "culture-travel" },
    { videoId: "MGKJ95A7VkA", title: "The SECRETS Behind the World's Most Famous Logos - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "news-ideas" },
    { videoId: "xWagYlGeRp0", title: "Five things Spaniards don’t do - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "culture-travel", variety: "Spain" },
    { videoId: "YqdB_7C7oMk", title: "This is why country flags aren’t purple - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "news-ideas" },
    { videoId: "JHFvYli1POc", title: "Guess the Spanish-Speaking Country with Just 4 Hints! - Beginner Spanish", source: "Dreaming Spanish · Beginner", topic: "culture-travel" },
    { videoId: "Vbm1Z9Qjy0Q", title: "Tour of Madrid in Slow Spanish", source: "Easy Spanish · Super Easy Spanish", topic: "culture-travel", variety: "Spain" },
    { videoId: "Cfh1g9Yn7-U", title: "Slow Spanish Tour of Barceloneta Neighbourhood", source: "Easy Spanish · Super Easy Spanish", topic: "culture-travel", variety: "Spain" },
    { videoId: "rMLfEL02QeY", title: "Tour Around Berlin in Slow Spanish", source: "Easy Spanish · Super Easy Spanish", topic: "culture-travel" },
    { videoId: "BhwnAYvzhm4", title: "Slow Spanish Tour of Mexico Park | Super Easy Spanish 98", source: "Easy Spanish · Super Easy Spanish", topic: "culture-travel", variety: "Mexico" },
    { videoId: "6CwX_8xM8eE", title: "How to Order Mexican Street Food (in Slow Spanish)", source: "Easy Spanish · Super Easy Spanish", topic: "culture-travel", variety: "Mexico" },
    { videoId: "KvSxhLryGP0", title: "Day of the Dead Traditions in Slow Spanish | Super Easy Spanish 92", source: "Easy Spanish · Super Easy Spanish", topic: "culture-travel", variety: "Mexico" },
    { videoId: "SDcJPk62qG0", title: "Casual Spanish Conversation about Summer Plans | Super Easy Spanish 109", source: "Easy Spanish · Super Easy Spanish", topic: "daily-life" },
    { videoId: "UPHmXouXHdM", title: "Working Out in Slow Spanish | Super Easy Spanish 101", source: "Easy Spanish · Super Easy Spanish", topic: "daily-life" },
    { videoId: "lZXrGDXsD-4", title: "LEARN SPANISH with REPETITION // EASY Comprehensible Input", source: "Spanish After Hours · Comprehensible Input", topic: "daily-life" },
    { videoId: "np8bQxtiNzI", title: "[Beg] Manolito Gafotas - Beginner Spanish - Books #1", source: "Dreaming Spanish · Beginner · Books", topic: "stories", variety: "Spain" },
    { videoId: "WekEN6S5-S0", title: "Verano Azul TV Series - Beginner Spanish - TV Shows #1", source: "Dreaming Spanish · Beginner · TV Shows", topic: "culture-travel", variety: "Spain" },
    { videoId: "3DntxjPjJ34", title: "Verano Azul Episode 1 explained - Beginner Spanish - TV Shows #7", source: "Dreaming Spanish · Beginner · TV Shows", topic: "stories", variety: "Spain" },
  ],
  b1: [
    { videoId: "xFXUVEnKZlc", title: "Can all Spanish speakers understand each other? - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "language-tips" },
    { videoId: "Gh_tOhtLBTc", title: "Do All Spanish Speakers Actually Speak the Same Language? - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "language-tips" },
    { videoId: "ov2Q5uEuB-w", title: "Learn Spanish With This Vlog: Exploring Barbados!", source: "Dreaming Spanish · Intermediate", topic: "culture-travel" },
    { videoId: "oHB56CqvHSU", title: "Can You Understand This Fun Spanish Challenge?", source: "Dreaming Spanish · Intermediate", topic: "daily-life" },
    { videoId: "1A9kpjdYJUg", title: "This Canadian Girl Is Fluent in Argentinian Spanish!", source: "Dreaming Spanish · Intermediate", topic: "interviews", variety: "Argentina" },
    { videoId: "cHe8iDfCgL8", title: "These 6 Habits Are Hurting Your Spanish", source: "Dreaming Spanish · Intermediate", topic: "language-tips" },
    { videoId: "3w3BmZP7ZvQ", title: "This Is Why You Understand Spanish But Can’t Speak It", source: "Dreaming Spanish · Intermediate", topic: "language-tips" },
    { videoId: "0kS55Qthn-o", title: "These English Translations Are Ruining Spanish", source: "Dreaming Spanish · Intermediate", topic: "language-tips" },
    { videoId: "kvJEn1JsB4c", title: "Why Do Spaniards Have a Lisp?", source: "Dreaming Spanish · Intermediate", topic: "language-tips", variety: "Spain" },
    { videoId: "APzZ2qBAbxU", title: "The Miracle of Panama (Explained in Slow Spanish)", source: "Dreaming Spanish · Intermediate", topic: "news-ideas" },
    { videoId: "C7R6p9YWzbg", title: "Latin Americans React to Spanish Movie Title Translations - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "language-tips" },
    { videoId: "imbFYo4Tl3o", title: "The Invisible Line That Divides South America", source: "Dreaming Spanish · Intermediate", topic: "culture-travel" },
    { videoId: "RWo2MYVUPzM", title: "10 Spanish-Speaking YouTube Channels You NEED to Follow", source: "Dreaming Spanish · Intermediate", topic: "language-tips" },
    { videoId: "O4liq0hTr2o", title: "You Won’t Believe This City Is in Latin America", source: "Dreaming Spanish · Intermediate", topic: "culture-travel", variety: "Latin America" },
    { videoId: "nVAP0GYxAs4", title: "Why 70% of Spain Is Empty", source: "Dreaming Spanish · Intermediate", topic: "culture-travel", variety: "Spain" },
    { videoId: "P5oergPAcXs", title: "Why You Still Can't Understand Movies and TV Shows in Spanish", source: "Dreaming Spanish · Intermediate", topic: "language-tips" },
    { videoId: "WWdTEF961r8", title: "Why US Latinos Can’t Speak Spanish", source: "Dreaming Spanish · Intermediate", topic: "language-tips" },
    { videoId: "uajyJOr_Mk8", title: "What Language Is Closest to Spanish?", source: "Dreaming Spanish · Intermediate", topic: "language-tips" },
    { videoId: "kzT56TY18z8", title: "What Is The Easiest Spanish Accent for Learners?", source: "Dreaming Spanish · Intermediate", topic: "language-tips" },
    { videoId: "fLOCnrj96U0", title: "Why English Sounds So Different in Southern Florida", source: "Dreaming Spanish · Intermediate", topic: "language-tips" },
    { videoId: "eKVxRAzq0Jc", title: "Can you survive speaking ONLY SPANISH in BRAZIL for 24hs? - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "culture-travel" },
    { videoId: "vPn5eo9NbWM", title: "SPANISH Speakers Rank ACCENTS From Easiest to Hardest - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "language-tips" },
    { videoId: "eHdGQjgyG0I", title: "NATIVE OR JUST FLUENT? Spanish Speakers Guess! - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "interviews" },
    { videoId: "Ag13d1A7xtc", title: "How Much Do Spaniards Know about the US? - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "interviews", variety: "Spain" },
    { videoId: "wC5737uXlGE", title: "Am I a REAL Latina? - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "interviews" },
    { videoId: "zIR2eBtkhN0", title: "Can You Survive 24 Hours in CANADA Speaking ONLY SPANISH? - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "culture-travel" },
    { videoId: "dB-btbvrRLM", title: "Spanish Vlog: The Beautiful City of Antigua Guatemala - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "culture-travel" },
    { videoId: "jvbiARc1dyA", title: "Celebrities You Didn't Know Speak Spanish! - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "language-tips" },
    { videoId: "pX8szhJJIEc", title: "Q&A | Natalia Answers Your Questions About Colombia! (Pt. 1) - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "interviews", variety: "Colombia" },
    { videoId: "frXV5Z-rMZ8", title: "NEVER say this in Spanish - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "language-tips" },
    { videoId: "4jWV0LyPqs4", title: "Which Spanish-Speaking Country is THE BEST? The Ultimate Debate - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "interviews" },
    { videoId: "wU6JMRcIA-E", title: "Can You Understand This EASY Spanish Conversation? - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "daily-life" },
    { videoId: "zUup-lRefn8", title: "Argentinian Girl Ranks the 68 Countries She’s Been To - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "culture-travel", variety: "Argentina" },
    { videoId: "wM6cvUcnvTk", title: "The hidden stories behind my Instagram posts! - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "daily-life" },
    { videoId: "qyKznSXpVR8", title: "How I got fluent in Portuguese - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "language-tips" },
    { videoId: "0rMUfn7BA8Y", title: "What I REALLY eat in a day (in slow Spanish) - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "daily-life" },
    { videoId: "e193zgEqmCU", title: "Is Christmas the same in all Spanish-speaking countries? - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "culture-travel" },
    { videoId: "OBZu4T-01Jg", title: "Spanish Vlog: I’m in the Dominican Republic! - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "culture-travel" },
    { videoId: "5RWFvzhId7U", title: "Can Spanish Speakers Understand Catalan? - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "language-tips", variety: "Spain" },
    { videoId: "ExLaVKbi2pg", title: "SURPRISE Q&A: Agustina responds! (Part 1) - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "interviews" },
    { videoId: "YJ8N3Fpc9wE", title: "LEARN SPANISH WITH THIS CONVERSATION - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "daily-life" },
    { videoId: "ypbPWdIio9o", title: "Colombian Girls React to Stereotypes About Colombia - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "interviews", variety: "Colombia" },
    { videoId: "mSjblmOt7wE", title: "Can You Guess the Spanish Accent?? - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "language-tips" },
    { videoId: "0kk2H2TxEDY", title: "Argentinian vs Spanish Gestures (Part 1) - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "culture-travel" },
    { videoId: "lt-Ee9rZyhM", title: "Colombian TV series you will LOVE - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "culture-travel", variety: "Colombia" },
    { videoId: "qBsAv-NtWko", title: "How Much Does a Colombian Know about Argentina? - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "interviews" },
    { videoId: "On4Uroj5xCY", title: "Argentinian Girl Ranks American Fast Food - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "culture-travel", variety: "Argentina" },
    { videoId: "7fVKkgqaTjk", title: "SLOW SPANISH: What I learned about America from Hollywood movies - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "culture-travel" },
    { videoId: "cneeDbhaffo", title: "Things that shocked me about England - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "culture-travel" },
    { videoId: "Ngd2UmcK3cU", title: "Summer in the US as a Teen - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "daily-life" },
    { videoId: "9GZWcx7_wXA", title: "Top 5 best Argentinian cities - Intermediate Spanish", source: "Dreaming Spanish · Intermediate", topic: "culture-travel", variety: "Argentina" },
    { videoId: "ybfyLfI5Ml0", title: "How Do You Start Your Day? | Easy Spanish 342", source: "Easy Spanish · Street Interviews", topic: "interviews" },
    { videoId: "hC-zjqsDYcE", title: "Are You an Introvert or an Extrovert? | Easy Spanish 365", source: "Easy Spanish · Street Interviews", topic: "interviews" },
    { videoId: "LTXWPfNhXzI", title: "At What Time Do You Have Dinner? | Easy Spanish 366", source: "Easy Spanish · Street Interviews", topic: "interviews" },
    { videoId: "fcYeXCacyrk", title: "Do Barcelona Locals Prefer Coffee or Tea? | Easy Spanish 354", source: "Easy Spanish · Street Interviews", topic: "interviews", variety: "Spain" },
    { videoId: "xyVZDmzt6HY", title: "Do You Clean Your Own House? | Easy Spanish 341", source: "Easy Spanish · Street Interviews", topic: "interviews" },
    { videoId: "3LrZQjEcneI", title: "How Healthy Do You Eat? | Easy Spanish 346", source: "Easy Spanish · Street Interviews", topic: "interviews" },
    { videoId: "asazqcTcZlM", title: "What's Your Favourite Book? | Easy Spanish 235", source: "Easy Spanish · Street Interviews", topic: "interviews" },
    { videoId: "7nh5k2xVT9I", title: "What Can You Get for $5 in Mexico City? | Easy Spanish 334", source: "Easy Spanish · Street Interviews", topic: "culture-travel", variety: "Mexico" },
    { videoId: "CTHoo_eIiIA", title: "Oaxaca vs Mexico City", source: "Easy Spanish · Intermediate", topic: "culture-travel", variety: "Mexico" },
    { videoId: "3nb_hjv5Y24", title: "LEARN SPANISH with This VLOG (w/ subtitles!)", source: "Spanish After Hours · Vlogs", topic: "daily-life" },
    { videoId: "RksAhxQd2-o", title: "Answering Google's Most Asked Questions About Spain || Spanish After Hours", source: "Spanish After Hours · Vlogs", topic: "culture-travel", variety: "Spain" },
    { videoId: "a6G1bmXayls", title: "What's Your Favorite Sport? | Easy Spanish 305", source: "Easy Spanish · Street Interviews", topic: "interviews", variety: "Mexico" },
    { videoId: "ISBxZXSDgWE", title: "We Asked People in Barcelona About Football and the Barça team! | Easy Spanish 236", source: "Easy Spanish · Street Interviews", topic: "interviews", variety: "Spain" },
    { videoId: "E1R1P_NyvF8", title: "How Do Barcelona Locals Stay In Shape? | Easy Spanish 379", source: "Easy Spanish · Street Interviews", topic: "interviews", variety: "Spain" },
  ],
  b2: [
    { videoId: "YBE5WPt9JBg", title: "Los guerrilleros (The Guerrillas) I Duolingo Spanish Podcast I Episode #10", source: "Duolingo Spanish Podcast", topic: "podcasts" },
    { videoId: "I5IuM5kXXW0", title: "La vida en los tiempos de coronavirus I Duolingo Spanish Podcast I Special Episode", source: "Duolingo Spanish Podcast", topic: "podcasts" },
    { videoId: "Zbd5i7JiIkY", title: "Sin vergüenza (Without Shame) I Duolingo Spanish Podcast I Episode #12", source: "Duolingo Spanish Podcast", topic: "podcasts" },
    { videoId: "G7-5DCXbPx4", title: "Memorias y milanesas I Duolingo Spanish Podcast I Episode #3", source: "Duolingo Spanish Podcast", topic: "podcasts" },
    { videoId: "UcZmsHERcDs", title: "En el camino I Duolingo Spanish Podcast I Episode #6", source: "Duolingo Spanish Podcast", topic: "podcasts" },
    { videoId: "zFRnsV_WEkg", title: "La voz de la calle (The Voice of the Street) I Duolingo Spanish Podcast I Episode #11", source: "Duolingo Spanish Podcast", topic: "podcasts" },
    { videoId: "XSuGVN9YWHY", title: "Helen Brown I Duolingo Spanish Podcast I Episode #5", source: "Duolingo Spanish Podcast", topic: "podcasts" },
    { videoId: "guadxMv8RI8", title: "Mi héroe, mi amigo I Duolingo Spanish Podcast I Episode #1", source: "Duolingo Spanish Podcast", topic: "podcasts" },
    { videoId: "C6DTIdov-aw", title: "Sin miedo I Duolingo Spanish Podcast I Episode #2", source: "Duolingo Spanish Podcast", topic: "podcasts" },
    { videoId: "vBBX139AClA", title: "Duolingo Spanish Podcast, Episode 17: Aventuras con mi padre (Adventures with my father)", source: "Duolingo Spanish Podcast", topic: "podcasts" },
    { videoId: "HluqO7sbe2c", title: "Refugiados (Refugees) I Duolingo Spanish Podcast I Episode #13", source: "Duolingo Spanish Podcast", topic: "podcasts" },
    { videoId: "kULTE5Mrw2I", title: "Piji y yo (Piji and I) I Duolingo Spanish Podcast I Episode #14", source: "Duolingo Spanish Podcast", topic: "podcasts" },
    { videoId: "mL6_AIrInWo", title: "Shakespeare en la montaña (Shakespeare in the Mountain) I Duolingo Spanish Podcast I Episode #16", source: "Duolingo Spanish Podcast", topic: "podcasts" },
    { videoId: "I3kS2f94qvo", title: "Una chilena en China I Duolingo Spanish Podcast I Episode #4", source: "Duolingo Spanish Podcast", topic: "podcasts" },
    { videoId: "Sebrv96h2Ak", title: "La maleta azul (The Blue Suitcase) I Duolingo Spanish Podcast I Episode #9", source: "Duolingo Spanish Podcast", topic: "podcasts" },
    { videoId: "AAs42Kh-m5g", title: "Cartas de papá I Duolingo Spanish Podcast I Episode #7", source: "Duolingo Spanish Podcast", topic: "podcasts" },
    { videoId: "T73d4tVwIDs", title: "Nuestro Naranjito (Our Little Orange) I Duolingo Spanish Podcast I Episode #15", source: "Duolingo Spanish Podcast", topic: "podcasts" },
    { videoId: "pNTXsehmS8E", title: "What Do Colombians Think of Spaniards? - Advanced Spanish", source: "Dreaming Spanish · Advanced", topic: "interviews" },
    { videoId: "pfmbBhG24YE", title: "We Finally Met… in Seville! - Advanced Spanish", source: "Dreaming Spanish · Advanced", topic: "daily-life", variety: "Spain" },
    { videoId: "8ogT5co7DTU", title: "What Do Spaniards Think about Spanish Salaries? - Advanced Spanish", source: "Dreaming Spanish · Advanced", topic: "interviews", variety: "Spain" },
    { videoId: "FhGr5oW27z4", title: "Things that surprised me about Japan - Advanced Spanish", source: "Dreaming Spanish · Advanced", topic: "culture-travel" },
    { videoId: "jIkLe1fX1WA", title: "How do planes fly? - Advanced Spanish", source: "Dreaming Spanish · Advanced", topic: "news-ideas" },
    { videoId: "JXs0wpiaaTw", title: "Playing Among Us - Advanced Spanish", source: "Dreaming Spanish · Advanced", topic: "daily-life" },
    { videoId: "mECAxJYzj0Y", title: "What’s the Most Important Thing in Life? | Easy Spanish 344", source: "Easy Spanish · Street Interviews", topic: "interviews" },
    { videoId: "eepCzRyNj1I", title: "How Do Mexicans Deal with Awkward Silences? | Easy Spanish 357", source: "Easy Spanish · Street Interviews", topic: "interviews", variety: "Mexico" },
    { videoId: "5FYGP2Jd1XA", title: "How Many Languages Do Barcelona Locals Speak? | Easy Spanish 356", source: "Easy Spanish · Street Interviews", topic: "interviews", variety: "Spain" },
    { videoId: "wnwjcJfC-1U", title: "We Tried 4 Olive Oil Varieties: This Is What We Learned! | Easy Spanish 359", source: "Easy Spanish · Street Interviews", topic: "culture-travel", variety: "Spain" },
    { videoId: "dQ7UvXzfycw", title: "We Tried to Find Spanish Speakers in Berlin | Easy Spanish 363", source: "Easy Spanish · Street Interviews", topic: "interviews" },
    { videoId: "0KfveqoFlDI", title: "Why Are You Learning Spanish? | Easy Spanish 361", source: "Easy Spanish · Street Interviews", topic: "interviews" },
    { videoId: "5zF2OqXmoG0", title: "Why Do Words Change in Different Spanish Accents? | Easy Spanish Podcast 113", source: "Easy Spanish · Easy Spanish Podcast", topic: "podcasts" },
    { videoId: "4y5G6fZtDnQ", title: "When You're Nervous to Speak Spanish... | Easy Spanish Podcast 131", source: "Easy Spanish · Easy Spanish Podcast", topic: "podcasts" },
    { videoId: "QMI9YegGels", title: "Why Do You Travel? | Easy Spanish Podcast 200", source: "Easy Spanish · Easy Spanish Podcast", topic: "podcasts" },
    { videoId: "eQIJumlvH-E", title: "A Cozy Podcast about Work to learn Spanish Effortlessly.", source: "Spanish After Hours · Podcast", topic: "podcasts" },
    { videoId: "nW4VX2Ke_pc", title: "La soledad del estudiante de español", source: "Español con Juan · Intermediate", topic: "language-tips", variety: "Spain" },
    { videoId: "BHPBQMwrsT8", title: "Me gusta viajar, pero...", source: "Español con Juan · Intermediate", topic: "culture-travel", variety: "Spain" },
    { videoId: "tAQntx85G78", title: "Best Way to Learn Spanish: Make a Fool of Yourself", source: "Español con Juan · Intermediate", topic: "language-tips", variety: "Spain" },
    { videoId: "6C_G5NXJajU", title: "What Argentinians Think About Maradona | Easy Spanish 262", source: "Easy Spanish · Street Interviews", topic: "interviews", variety: "Argentina" },
  ],
  c1: [
    { videoId: "Nvcr_dvP-S0", title: "How do low-cost airlines make money? - Advanced Spanish", source: "Dreaming Spanish · Advanced", topic: "news-ideas" },
    { videoId: "-juyR8dX2fw", title: "Madrid - Advanced Spanish - Places in Spain #10", source: "Dreaming Spanish · Advanced", topic: "culture-travel", variety: "Spain" },
    { videoId: "vmp7gnY3E58", title: "The region of Extremadura - Advanced Spanish", source: "Dreaming Spanish · Advanced", topic: "culture-travel", variety: "Spain" },
    { videoId: "LDjkk6fWTQ8", title: "Meeting Friends - Advanced Spanish - Daily Life #41", source: "Dreaming Spanish · Advanced", topic: "daily-life" },
    { videoId: "-oVGKqOQtXI", title: "Talking about Chile - Advanced Spanish - Tourism & Travel #28", source: "Dreaming Spanish · Advanced", topic: "culture-travel" },
    { videoId: "s_3qdy9S5Ks", title: "Carlos's efforts to preserve Ladino - Advanced Spanish", source: "Dreaming Spanish · Advanced", topic: "language-tips" },
    { videoId: "MxKwIcQMGWw", title: "Why doesn't the Spanish national anthem have lyrics? - Advanced Spanish", source: "Dreaming Spanish · Advanced", topic: "news-ideas", variety: "Spain" },
    { videoId: "4LR0WiVtBx4", title: "Digital nomads, good or bad - Advanced Spanish - Society #16", source: "Dreaming Spanish · Advanced", topic: "news-ideas" },
    { videoId: "lOWozjsE3JQ", title: "Interview with No Hay Tos podcast - Advanced Spanish - Language Learning #27", source: "Dreaming Spanish · Advanced", topic: "interviews" },
    { videoId: "hHbgRS5A-yI", title: "Panama - Advanced Spanish", source: "Dreaming Spanish · Advanced", topic: "culture-travel" },
    { videoId: "lfStwhN-hU0", title: "With Oso Latino Habla Español - Advanced Spanish - Language Learning #30", source: "Dreaming Spanish · Advanced", topic: "interviews" },
    { videoId: "QB4efS_sbqs", title: "Steve Kaufman on knowing Spanish when traveling - Advanced Spanish", source: "Dreaming Spanish · Advanced", topic: "interviews" },
    { videoId: "rtcAfmWYQgc", title: "Luca learned Spanish in Barcelona - Advanced Spanish", source: "Dreaming Spanish · Advanced", topic: "interviews", variety: "Spain" },
    { videoId: "khxZPSv16HA", title: "No Hay Tos talk about emigrating to the US - Advanced Spanish", source: "Dreaming Spanish · Advanced", topic: "interviews" },
    { videoId: "YbahIjEG2i4", title: "Laura's time in Tokyo - Advanced Spanish", source: "Dreaming Spanish · Advanced", topic: "culture-travel" },
    { videoId: "SDk0N2QoC_4", title: "What to visit in Bogota - Advanced Spanish", source: "Dreaming Spanish · Advanced", topic: "culture-travel", variety: "Colombia" },
    { videoId: "x95lZUdAdCc", title: "The worst blind date of my life - Advanced Spanish", source: "Dreaming Spanish · Advanced", topic: "stories" },
    { videoId: "WCoBT1x1abk", title: "Calling to get my Internet fixed - Advanced Spanish", source: "Dreaming Spanish · Advanced", topic: "daily-life" },
    { videoId: "6Mq-DJMMeRk", title: "I love movies, but I hate movie theaters - Advanced Spanish", source: "Dreaming Spanish · Advanced", topic: "daily-life" },
    { videoId: "FbzSztEoNYk", title: "Eating out in the Beverly Hills of Mexico - Advanced Spanish", source: "Dreaming Spanish · Advanced", topic: "culture-travel", variety: "Mexico" },
    { videoId: "TKPR5GFF4qQ", title: "Visiting the ruins of Teotihuacan - Advanced Spanish", source: "Dreaming Spanish · Advanced", topic: "culture-travel", variety: "Mexico" },
    { videoId: "dmXUtGZVsks", title: "Can I Find SPANISH SPEAKERS in IRELAND? - Advanced Spanish", source: "Dreaming Spanish · Advanced", topic: "culture-travel" },
    { videoId: "yG80JZbOtbg", title: "5 Secret Spots in Barcelona - Advanced Spanish", source: "Dreaming Spanish · Advanced", topic: "culture-travel", variety: "Spain" },
    { videoId: "tdp_dz24bWc", title: "Mexicans Share Their Recent Happy News! - Advanced Spanish", source: "Dreaming Spanish · Advanced", topic: "interviews", variety: "Mexico" },
    { videoId: "RYeYeB7y11w", title: "Colombian Girl Shows You Around Italy! - Advanced Spanish", source: "Dreaming Spanish · Advanced", topic: "culture-travel" },
    { videoId: "7-liwRPKbbg", title: "\"Guillotina\", \"restaurante\" y otras palabras que el español heredó del francés", source: "BBC News Mundo · Native media", topic: "language-tips" },
    { videoId: "vmn_Arwoev4", title: "¿Por qué tenemos la B y la V en español si suenan igual?", source: "BBC News Mundo · Native media", topic: "language-tips" },
    { videoId: "t-EjahwJLtY", title: "¿Cuáles son las letras menos usadas del español?", source: "BBC News Mundo · Native media", topic: "language-tips" },
    { videoId: "oCQTnZrwxtE", title: "Las palabras más difíciles de pronunciar en español para los no hispanohablantes", source: "BBC News Mundo · Native media", topic: "language-tips" },
    { videoId: "ljGdwLL9YT4", title: "5 de los errores más comunes que cometemos a la hora de hablar y escribir en español", source: "BBC News Mundo · Native media", topic: "language-tips" },
    { videoId: "YPmLtudnWbo", title: "Las sorprendentes razones por las que estos niños quieren aprender español en Estados Unidos", source: "BBC News Mundo · Native media", topic: "news-ideas" },
    { videoId: "gILv8E38Jk4", title: "La técnica boomer para aprender idiomas", source: "Español con Juan · Intermediate", topic: "language-tips", variety: "Spain" },
    { videoId: "OrsOhEsY05c", title: "Why You Didn't Learn Spanish at School (with Luca Lampariello) | Easy Spanish Podcast 160", source: "Easy Spanish · Easy Spanish Podcast", topic: "podcasts" },
    { videoId: "FOIPy_cmoX4", title: "Learning Languages with Music | Easy Spanish Podcast 174", source: "Easy Spanish · Easy Spanish Podcast", topic: "podcasts" },
    { videoId: "deHBwolpfqE", title: "Keep Translating in Your Head? | Easy Spanish Podcast 195", source: "Easy Spanish · Easy Spanish Podcast", topic: "podcasts" },
  ],
  c2: [
    { videoId: "iHew_Vgtw5Q", title: "Cómo las ingeniosas cajas de Ward transformaron la economía mundial", source: "BBC News Mundo · Native media", topic: "news-ideas" },
    { videoId: "_g32ammZzRI", title: "Qué dice la ciencia sobre las personas sin parentesco que se parecen mucho", source: "BBC News Mundo · Native media", topic: "news-ideas" },
    { videoId: "Fr5zTsLiCkI", title: "El \"bosque bocabajo\" que sostiene a Venecia desde hace más de 1.600 años", source: "BBC News Mundo · Native media", topic: "news-ideas" },
    { videoId: "KD1_rWvZnzg", title: "Cómo nació el cero y su larga batalla para convertirse en número", source: "BBC News Mundo · Native media", topic: "news-ideas" },
    { videoId: "pXHZC5kIAss", title: "¿Por qué los seres humanos somos la única especie que puede hablar?", source: "BBC News Mundo · Native media", topic: "news-ideas" },
    { videoId: "W6Jex5PJrKo", title: "Los misteriosos componentes de los que está hecho el 95% del universo", source: "BBC News Mundo · Native media", topic: "news-ideas" },
    { videoId: "x0wLs3fz2_U", title: "Las soluciones de Escandinavia para luchar contra el cambio climático", source: "BBC News Mundo · Native media", topic: "news-ideas" },
    { videoId: "M2ERw9vCBwI", title: "\"Una puerta a otro mundo\": dentro de las bellas y peligrosas cuevas de un glaciar", source: "BBC News Mundo · Native media", topic: "news-ideas" },
    { videoId: "jpeNrCCm4ZU", title: "La explicación física del “gol imposible” de Roberto Carlos con el Real Madrid hace 20 años", source: "BBC News Mundo · Native media", topic: "news-ideas" },
  ],
};

export function videoUrlFor(videoId: string): string {
  return `https://www.youtube.com/watch?v=${videoId}`;
}
