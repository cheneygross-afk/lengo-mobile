// The next lesson on a lazily loaded course's path (every course but the
// Spanish one): Home's "Continue" card, and the Deep End app's free
// try-out on the Welcome screen (a learner with nothing done gets the
// course's first lesson). Moved out of HomeScreen.tsx 2026-12-10.
import { getCompletedMap, syncCompletedMapFromCloud } from "@/lib/lessons/completion";
import { displayTitle } from "@/lib/lessons/levels";
import { FRENCH_LEVELS, loadFrenchLevel, nextFrenchLesson } from "@/lib/lessons/french";
import { GERMAN_LEVELS, loadGermanLevel, nextGermanLesson } from "@/lib/lessons/german";
import { PORTUGUESE_LEVELS, loadPortugueseLevel, nextPortugueseLesson } from "@/lib/lessons/portuguese";
import { KOREAN_PATH_LEVELS, loadKoreanLevel, nextKoreanLesson } from "@/lib/lessons/korean";
import { ITALIAN_PATH_LEVELS, loadItalianLevel, nextItalianLesson } from "@/lib/lessons/italian";
import {
  REMOTE_COURSE_LEVELS,
  loadRemoteCourseLevel,
  nextRemoteCourseLesson,
  type RemoteCourseId,
} from "@/lib/lessons/remoteCourses";

// French's, German's and Portuguese's "Continue" card: the next lesson on
// its path, worked out only while that course is selected (its lessons
// load on demand, lessons/french.ts, lessons/german.ts, lessons/portuguese.ts).
export type CourseNext = { slug: string; levelPath: string; label: string; number: number; title: string } | null;

export type LazyCourse = "fr" | "de" | "pt" | "ko" | "it" | "ja" | "zh" | "en";

export const isRemoteCourse = (course: LazyCourse): course is RemoteCourseId => course === "ja" || course === "zh" || course === "en";

export async function loadCourseNext(course: LazyCourse, fromCloud: boolean): Promise<CourseNext> {
  // Japanese, Chinese and English share one implementation (lessons/remoteCourses.ts).
  if (isRemoteCourse(course)) {
    const levels = REMOTE_COURSE_LEVELS[course];
    const maps = await Promise.all(
      levels.map((l) => (fromCloud ? syncCompletedMapFromCloud(l.levelPath) : getCompletedMap(l.levelPath)))
    );
    const found = await nextRemoteCourseLesson(course, Object.fromEntries(levels.map((l, i) => [l.levelPath, maps[i]])));
    if (!found) return null;
    const data = await loadRemoteCourseLevel(found.level.levelPath);
    return {
      slug: found.lesson.slug,
      levelPath: found.level.levelPath,
      label: found.level.label,
      number: found.lesson.number,
      title: displayTitle(found.lesson, data.lessons),
    };
  }
  const levels: { levelPath: string }[] =
    course === "fr"
      ? FRENCH_LEVELS
      : course === "de"
        ? GERMAN_LEVELS
        : course === "pt"
          ? PORTUGUESE_LEVELS
          : course === "ko"
            ? KOREAN_PATH_LEVELS
            : ITALIAN_PATH_LEVELS;
  const maps = await Promise.all(
    levels.map((l) => (fromCloud ? syncCompletedMapFromCloud(l.levelPath) : getCompletedMap(l.levelPath)))
  );
  const completed = Object.fromEntries(levels.map((l, i) => [l.levelPath, maps[i]]));
  const found =
    course === "fr"
      ? await nextFrenchLesson(completed)
      : course === "de"
        ? await nextGermanLesson(completed)
        : course === "pt"
          ? await nextPortugueseLesson(completed)
          : course === "ko"
            ? await nextKoreanLesson(completed)
            : await nextItalianLesson(completed);
  if (!found) return null;
  const data =
    course === "fr"
      ? await loadFrenchLevel(found.level.key as Parameters<typeof loadFrenchLevel>[0])
      : course === "de"
        ? await loadGermanLevel(found.level.key as Parameters<typeof loadGermanLevel>[0])
        : course === "pt"
          ? await loadPortugueseLevel(found.level.key as Parameters<typeof loadPortugueseLevel>[0])
          : course === "ko"
            ? await loadKoreanLevel(found.level.key as Parameters<typeof loadKoreanLevel>[0])
            : await loadItalianLevel(found.level.key as Parameters<typeof loadItalianLevel>[0]);
  return {
    slug: found.lesson.slug,
    levelPath: found.level.levelPath,
    label: found.level.label,
    number: found.lesson.number,
    title: displayTitle(found.lesson, data.lessons),
  };
}
