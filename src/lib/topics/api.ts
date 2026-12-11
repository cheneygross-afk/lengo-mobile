// Learn Spanish by topic in the app: the website's subjects (lengo
// src/lib/topics, GET /api/topics), downloaded when a Topics screen opens
// and kept on the phone, so a new or changed subject reaches the app with
// the next website deploy and the last copy still opens offline. The
// types mirror lengo src/lib/topics/types.ts; keep them in step.
import { APP_WEBSITE } from "@/lib/appVariant";
import { readJSON, writeJSON } from "@/lib/storage/asyncStore";

export const TOPIC_LEVELS = ["beginner", "intermediate", "advanced"] as const;
export type TopicLevel = (typeof TOPIC_LEVELS)[number];

export const TOPIC_LEVEL_LABEL: Record<TopicLevel, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};
export const TOPIC_LEVEL_NOTE: Record<TopicLevel, string> = {
  beginner: "For Beginner and Elementary learners: short sentences, present tense.",
  intermediate: "For Intermediate and Upper Intermediate learners: past tenses and opinions.",
  advanced: "For Advanced and Mastery learners: real-world Spanish on the subject.",
};
/** Internal grade level for the writing feedback (never shown). */
export const TOPIC_GRADE_LEVEL: Record<TopicLevel, string> = { beginner: "A2", intermediate: "B1", advanced: "C1" };

export type TopicQuestion = { question: string; options: string[]; correctIndex: number; explanation: string };
export type TopicPack = {
  words: { es: string; en: string }[];
  read: { title: string; paragraphs: string[]; questions: TopicQuestion[] };
  listen: { title: string; speaker: string; paragraphs: string[]; questions: TopicQuestion[] };
  write: { prompt: string; rubric: string[]; minWords: number; maxWords: number; modelAnswer: string };
  talk: { opener: string; translation: string };
};
export type Topic = {
  slug: string;
  name: string;
  nameEs: string;
  emoji: string;
  blurb: string;
  interest: string;
  more: { label: string; url: string; licence: string }[];
  levels: Record<TopicLevel, TopicPack>;
};

/** Luz's six chat levels, folded into the three topic bands. */
export function topicLevelForTalk(level: string): TopicLevel {
  if (level === "beginner" || level === "elementary") return "beginner";
  if (level === "intermediate" || level === "upper") return "intermediate";
  return "advanced";
}

const URL = `${APP_WEBSITE.replace("deependlanguages.com", "deependspanish.com")}/api/topics`;
const STORE = "deepend-topics-v1";
const LEVEL_STORE = "deepend-topic-level";
let cache: { at: number; topics: Topic[] } | null = null;

/** The saved copy right away (or null), for a screen's first paint. */
export function cachedTopics(): Topic[] | null {
  return cache?.topics ?? null;
}

export async function fetchTopics(): Promise<Topic[]> {
  if (cache && Date.now() - cache.at < 60 * 60 * 1000) return cache.topics;
  try {
    const res = await fetch(URL);
    if (!res.ok) throw new Error(`topics ${res.status}`);
    const data = await res.json();
    const topics: Topic[] = Array.isArray(data?.topics) ? data.topics : [];
    if (!topics.length) throw new Error("no topics");
    cache = { at: Date.now(), topics };
    void writeJSON(STORE, topics);
    return topics;
  } catch (e) {
    const saved = await readJSON<Topic[]>(STORE, []);
    if (saved.length) {
      cache = { at: 0, topics: saved };
      return saved;
    }
    throw e;
  }
}

export async function loadTopicLevel(): Promise<TopicLevel> {
  const v = await readJSON<string>(LEVEL_STORE, "beginner");
  return (TOPIC_LEVELS as readonly string[]).includes(v) ? (v as TopicLevel) : "beginner";
}
export function saveTopicLevel(l: TopicLevel): void {
  void writeJSON(LEVEL_STORE, l);
}
