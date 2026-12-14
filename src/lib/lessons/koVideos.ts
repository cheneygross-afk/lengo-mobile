// Synced from cheneygross-afk/lengo:src/lib/lessons/koVideos.ts by scripts/sync-content.mjs -- edit it there, not here.
// The Korean course's videos: real YouTube videos LINKED from the course
// (thumbnail cards that open youtube.com), never embedded, downloaded,
// transcribed or re-hosted -- the same rule as jaVideos.ts and the Spanish
// lessonVideos.ts, whose LessonVideo shape and VideoCard these reuse.
//
// Sources, roughly by level:
// - KoreanClass101: listening-comprehension compilations from absolute
//   beginner to advanced, and short listening-practice scenes.
// - 태웅쌤 Comprehensible Input Korean: slow Korean with pictures for
//   beginners.
// - Learn Korean with GO! Billy Korean: the Beginner Korean Course.
// - Talk To Me In Korean: real-life conversations and expressions
//   explained in Korean.
// - Didi's Korean Culture Podcast: everyday topics in clear, natural
//   Korean, all in Korean.
// - 세바시 강연 (Sebasi Talk): fifteen-minute talks given in Korean.
// - TEDxSeoul talks given in Korean.
//
// Every ID and title here came from a YouTube search result on
// 2026-12-04. The build machine cannot reach youtube.com, so they were not
// test-played: if a card shows no thumbnail, remove that entry.
import type { LessonVideo } from "./lessonVideos";

export type KoLevelPath = "a1" | "a2" | "b1" | "b2" | "c1" | "c2";

// One line under the "Watch & listen" heading on each Korean level page.
export const KO_WATCH_INTRO: Record<KoLevelPath, string> = {
  a1: "Slow, clear Korean for beginners: first lessons and easy listening.",
  a2: "Short everyday scenes and easy stories, a little faster.",
  b1: "Longer listening practice and a podcast all in Korean, on everyday topics.",
  b2: "Natural Korean about life in Korea and about the language itself.",
  c1: "Talks given in Korean for Korean audiences, and long listening practice.",
  c2: "Media made for native speakers: talks from Seoul on ideas, science and the arts.",
};

const KC = "KoreanClass101";
const CI = "태웅쌤 · Comprehensible Input Korean";
const DIDI = "Didi's Korean Culture Podcast";
const TTMIK = "Talk To Me In Korean";
const SEBASI = "세바시 강연";
const TEDX = "TEDxSeoul";

export const KO_LEVEL_WATCH_VIDEOS: Record<KoLevelPath, LessonVideo[]> = {
  a1: [
    {
      videoId: "FIeswhDOleM",
      title: "Introduce myself and my friends in Korean",
      source: CI,
      topic: "daily-life",
    },
    {
      videoId: "YJ4N67GUJR0",
      title: "Like, Don't Like in Korean",
      source: `${CI} · Beginner`,
      topic: "stories",
    },
    {
      videoId: "f91PZmjhZGA",
      title: "Daily Routine",
      source: CI,
      topic: "daily-life",
    },
    {
      videoId: "xUiHoufw_Pk",
      title:
        "25 Minutes of Korean Listening Comprehension for Absolute Beginners",
      source: `${KC} · Absolute Beginner`,
      topic: "stories",
    },
    {
      videoId: "V477C7I3U-s",
      title: "Learn Korean in 50 Minutes - ALL Basics Every Beginners Need",
      source: KC,
      topic: "language-tips",
    },
    {
      videoId: "sx0yyQqkpqo",
      title: "Billy Go's Beginner Korean Course",
      source: "Learn Korean with GO! Billy Korean",
      topic: "language-tips",
    },
  ],
  a2: [
    {
      videoId: "HyFY3Ku_04I",
      title: "Comprehensible Input Korean Vlog #1 - Who's That Girl?",
      source: CI,
      topic: "stories",
    },
    {
      videoId: "nYJPbNi_0Lw",
      title: "35 Minutes of Korean Listening Comprehension for Beginners",
      source: `${KC} · Beginner`,
      topic: "stories",
    },
    {
      videoId: "whZ71C4sXnM",
      title: "34 Minutes of Korean Listening Comprehension for Beginner",
      source: `${KC} · Beginner`,
      topic: "stories",
    },
    {
      videoId: "DkaH_Sr5ZIA",
      title: "Korean Listening Practice - Making Plans for the Day in Korean",
      source: KC,
      topic: "daily-life",
    },
  ],
  b1: [
    {
      videoId: "gQZbwT2VnBQ",
      title:
        "50 Minutes of Korean Listening Comprehension for Intermediate Learners",
      source: `${KC} · Intermediate`,
      topic: "stories",
    },
    {
      videoId: "WCFvurrLx10",
      title: "Korean Listening Practice - Reading Korean Job Postings",
      source: KC,
      topic: "daily-life",
    },
    {
      videoId: "c84U7UeA9aY",
      title:
        "Korean Listening Practice - Which Bank Should You Choose in South Korea?",
      source: KC,
      topic: "daily-life",
    },
    {
      videoId: "jhUnM7jekNo",
      title: "Real-Life Korean Conversations: Intermediate [First Chapter]",
      source: TTMIK,
      topic: "interviews",
    },
    {
      videoId: "awXMLgotvPk",
      title: "한국의 헬스장은 얼마일까?",
      source: DIDI,
      topic: "culture-travel",
    },
    {
      videoId: "QoQWiuYSqao",
      title: "【1-Hour Korean Listening】 같이 산책해요! (Walk & Talk)",
      source: DIDI,
      topic: "podcasts",
    },
  ],
  b2: [
    {
      videoId: "dx_UNzL7hAk",
      title:
        "한국인도 헷갈리는 한국어?! (Why Does Korean Often Have No Subject?)",
      source: DIDI,
      topic: "language-tips",
    },
    {
      videoId: "NjW5Ady12x0",
      title: "팟캐스트는 잘 들리는데 다른 한국어는 안들려요",
      source: DIDI,
      topic: "language-tips",
    },
    {
      videoId: "Hrvo0Mrv0tg",
      title: "새해 복 많이 받으세요! Didi의 2026년 목표",
      source: DIDI,
      topic: "podcasts",
    },
    {
      videoId: "7L-9y5M0sxY",
      title: "Intermediate Korean Expressions Explained in Korean",
      source: TTMIK,
      topic: "language-tips",
    },
  ],
  c1: [
    {
      videoId: "s3Om1VxeMhE",
      title: "60 Minutes of Advanced Korean Listening Comprehension",
      source: `${KC} · Advanced`,
      topic: "stories",
    },
    {
      videoId: "nxUxWH9Mh9k",
      title: "[세바시 몰아보기] 글을 써야 하는 이유",
      source: SEBASI,
      topic: "news-ideas",
    },
    {
      videoId: "QDYFwWvQqfw",
      title: "그래, 여기까지 잘 왔다",
      source: SEBASI,
      topic: "news-ideas",
    },
    {
      videoId: "8FywsZSGhSA",
      title: "나는 당신을 봅니다",
      source: SEBASI,
      topic: "news-ideas",
    },
    {
      videoId: "FtEQel-1XVs",
      title: "함께 믿는 가치, 공동체의 보이지 않는 힘이 됩니다 | 김지윤 박사",
      source: TEDX,
      topic: "news-ideas",
    },
  ],
  c2: [
    {
      videoId: "D35qys8YZpo",
      title: "Telling the new story in the old form: Jaram Lee at TEDxSeoul",
      source: TEDX,
      topic: "culture-travel",
    },
    {
      videoId: "K4i0K9kZl2I",
      title: "급진적인 변화를 위해 선택해야 할 매 순간을 상상합시다",
      source: TEDX,
      topic: "news-ideas",
    },
    {
      videoId: "g3NqZtgRG6A",
      title: "생태적 전환: 기후 및 생물다양성 위기",
      source: TEDX,
      topic: "news-ideas",
    },
    {
      videoId: "hmlBhqxTwTE",
      title:
        "질문 하나가 바꾼 세상: 디지털 시대, 함께 배우는 힘 | 이채린 클라썸 대표",
      source: TEDX,
      topic: "news-ideas",
    },
    {
      videoId: "2LE82uZ6rf0",
      title: "AI Agent 시대: 인간과 기술이 공존하는 미래",
      source: TEDX,
      topic: "news-ideas",
    },
    {
      videoId: "SP67ty4SXQA",
      title: "Starting from where I am: Doojin Hwang at TEDxSeoul",
      source: TEDX,
      topic: "news-ideas",
    },
  ],
};
