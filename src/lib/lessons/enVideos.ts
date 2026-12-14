// Synced from cheneygross-afk/lengo:src/lib/lessons/enVideos.ts by scripts/sync-content.mjs -- edit it there, not here.
// The English course's videos (for Spanish speakers): real YouTube videos
// LINKED from each level page (thumbnail cards that open youtube.com), never
// embedded, downloaded or re-hosted, the same rule as koVideos.ts and
// lessonVideos.ts. American English sources first, to match the course.
//
// Every ID and title came from a YouTube search on 2026-12-06 and was
// checked against YouTube's oEmbed endpoint that day. Level codes and exam
// names are left out of the titles (no-CEFR rule for learner text).
import type { LessonVideo } from "./lessonVideos";

export type EnLevelPath = "a1" | "a2" | "b1" | "b2" | "c1" | "c2";

// One line under "Mira y escucha" on each English level page (Spanish, like
// the rest of the level page for this course).
export const EN_WATCH_INTRO: Record<EnLevelPath, string> = {
  a1: "Inglés lento y claro para empezar: primeras conversaciones e historias fáciles.",
  a2: "Escenas cotidianas y conversaciones cortas, un poco más rápido.",
  b1: "Conversaciones reales y entrevistas en la calle, con gramática explicada en inglés.",
  b2: "Inglés natural de Estados Unidos: pódcasts, conversaciones y expresiones de todos los días.",
  c1: "Charlas y explicaciones hechas para hablantes nativos.",
  c2: "Medios para nativos: charlas TED, noticias y documentales.",
};

const VOA = "VOA Learning English";
const JEN = "English with Jennifer";
const CI = "English Comprehensible Input for ESL Beginners";
const VAN = "Speak English With Vanessa";
const RACHEL = "Rachel's English";
const TED = "TED";

export const EN_LEVEL_WATCH_VIDEOS: Record<EnLevelPath, LessonVideo[]> = {
  a1: [
    { videoId: "WR9_nsLyaEY", title: "Let's Learn English Lesson 1: Welcome!", source: VOA, topic: "stories" },
    { videoId: "1-U7o9xjWQc", title: "Let's Learn English Lesson 2: Hello, I'm Anna!", source: VOA, topic: "stories" },
    { videoId: "lDaZB5BBw7M", title: "Let's Learn English Lesson 5: Where Are You?", source: VOA, topic: "stories" },
    { videoId: "AzES-nhQFzk", title: "Hello. How are you?", source: JEN, topic: "language-tips" },
    { videoId: "zBNQQ0ZFZbg", title: "My name is...", source: JEN, topic: "language-tips" },
    { videoId: "31AtaK035JQ", title: "Very Easy Simple English Story for Total Beginners", source: CI, topic: "stories" },
    { videoId: "2V5W4yF_Yqo", title: "Bob Wants to Swim", source: CI, topic: "stories" },
    { videoId: "yYDvCPPEL_4", title: "Dan Goes to Work", source: CI, topic: "daily-life" },
  ],
  a2: [
    { videoId: "34LhID6vT1k", title: "Let's Learn English Lesson 10: Come Over to My Place", source: VOA, topic: "stories" },
    { videoId: "rn7kmGroxKs", title: "Let's Learn English Lesson 28: I Passed It!", source: VOA, topic: "stories" },
    { videoId: "xfMnWypEufs", title: "Let's Learn English Lesson 31: Take Me Out to the Ball Game", source: VOA, topic: "culture-travel" },
    { videoId: "-8GrP6csOPo", title: "Basic English: Everyday Greetings", source: JEN, topic: "language-tips" },
    { videoId: "BZObLA7OxX8", title: "English Speaking Practice: Talk About Your Morning Routine", source: VAN, topic: "daily-life" },
    { videoId: "G2xWg2ckKHI", title: "Easy English 8: What are you doing today?", source: "Easy Languages", topic: "interviews" },
    { videoId: "AmlF6xq2SaQ", title: "Easy English 11: What do you like about New York?", source: "Easy Languages", topic: "interviews" },
  ],
  b1: [
    { videoId: "4XaAE5NRHVM", title: "Let's Learn English, Level 2, Lesson 1: Budget Cuts", source: VOA, topic: "stories" },
    { videoId: "xokbf-np33Q", title: "Let's Learn English, Level 2, Lesson 2: The Interview", source: VOA, topic: "stories" },
    { videoId: "a7X5ftOnp74", title: "Let's Learn English, Level 2, Lesson 3: He Said, She Said", source: VOA, topic: "stories" },
    { videoId: "O08F0xp1UGk", title: "Let's Learn English, Level 2, Lesson 10: Visit to Peru", source: VOA, topic: "culture-travel" },
    { videoId: "5HBEw6cY17g", title: "Reported Speech (Intro)", source: JEN, topic: "language-tips" },
    { videoId: "KXwxTXzjyyk", title: "English Speaking Practice: 8 Conversations for Daily Life", source: VAN, topic: "daily-life" },
    { videoId: "OlyYE6USuO0", title: "Easy English 29: Talking about the future", source: "Easy Languages", topic: "interviews" },
    { videoId: "B0YkZwkz5TY", title: "Everyday Grammar: Understanding Fast Talkers", source: VOA, topic: "language-tips" },
  ],
  b2: [
    { videoId: "g37eDSXO0DQ", title: "Real English Conversation (American Accent)", source: RACHEL, topic: "interviews" },
    { videoId: "-JNjsOX0N0c", title: "English Job Interview Dos and Don'ts", source: RACHEL, topic: "daily-life" },
    { videoId: "X99fpJ2HB0A", title: "Advanced English Conversation: Daily Routine English", source: VAN, topic: "daily-life" },
    { videoId: "Ntw6fx8DQUU", title: "Learn English in 30 Minutes!", source: "All Ears English", topic: "podcasts" },
    { videoId: "DsUZ3dfZMME", title: "Experiences, Part 1: How to Talk About Your Life", source: "All Ears English", topic: "podcasts" },
    { videoId: "7N1TDJn-NgM", title: "I use these 23 phrasal verbs every day!", source: "JForrest English", topic: "language-tips" },
    { videoId: "b_ka3-253h0", title: "English in a Minute: No Brainer", source: VOA, topic: "language-tips" },
    { videoId: "FWTNMzK9vG4", title: "Why you procrastinate even when it feels bad", source: "TED-Ed", topic: "news-ideas" },
  ],
  c1: [
    { videoId: "arj7oStGLkU", title: "Inside the Mind of a Master Procrastinator", source: `${TED} · Tim Urban`, topic: "news-ideas" },
    { videoId: "qp0HIF3SfI4", title: "How Great Leaders Inspire Action", source: `${TED} · Simon Sinek`, topic: "news-ideas" },
    { videoId: "6Af6b_wyiwI", title: "The next outbreak? We're not ready", source: `${TED} · Bill Gates`, topic: "news-ideas" },
    { videoId: "NVd8kuufBhM", title: "What really happened during the Salem Witch Trials", source: "TED-Ed", topic: "culture-travel" },
    { videoId: "lXfEK8G8CUI", title: "How the Immune System Actually Works", source: "Kurzgesagt", topic: "news-ideas" },
    { videoId: "9D420SOmL6U", title: "Homer Simpson: An economic analysis", source: "Vox", topic: "news-ideas" },
    { videoId: "lbiHszkDcVA", title: "How do Americans Speak so Fast?", source: RACHEL, topic: "language-tips" },
  ],
  c2: [
    { videoId: "iG9CE55wbtY", title: "Do schools kill creativity?", source: `${TED} · Sir Ken Robinson`, topic: "news-ideas" },
    { videoId: "iCvmsMzlF7o", title: "The Power of Vulnerability", source: `${TED} · Brené Brown`, topic: "news-ideas" },
    { videoId: "Ks-_Mh1QhMc", title: "Your Body Language May Shape Who You Are", source: `${TED} · Amy Cuddy`, topic: "news-ideas" },
    { videoId: "Yocja_N5s1I", title: "The Agricultural Revolution", source: "CrashCourse · World History", topic: "culture-travel" },
    { videoId: "pafA-RU3q7U", title: "The End of Oil, Explained", source: "Vox", topic: "news-ideas" },
    { videoId: "d95dOH-7GHM", title: "Memory, Explained", source: "Vox", topic: "news-ideas" },
    { videoId: "J3jUEB7qmt8", title: "Charlie Wilson: Tiny Desk Concert", source: "NPR Music", topic: "culture-travel" },
  ],
};
