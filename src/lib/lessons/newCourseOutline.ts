// The new Spanish course's outline and steps (types and pure helpers, no
// downloads), for lessons/newCourse.ts and the screens. See newCourse.ts.
import type { Lesson } from "./types";
import type { InterestTopic } from "../interests";
import type { LessonVideo } from "./lessonVideos";

export type NewCourseId = "es";

export type NewLesson = {
  slug: string;
  /** The current-course level it was made from. */
  from: string;
  /** Where its progress is kept ("a1"). */
  home: string;
  /** One per part. */
  titles: string[];
  parts: number;
  minutes: number;
  partMinutes: number;
  free: boolean;
};

export type NewUnit = {
  level: string;
  unit: number;
  title: string;
  look: { word: string; title: string };
  /** Screens in Spanish from this level up (the website's spanishScreens). */
  spanishScreens: boolean;
  lessons: NewLesson[];
  /** The unit check's slug, if it has one. */
  check: string | null;
  checkMinutes: number;
  /** The Read and write lesson's slug, if it has one. */
  task: string | null;
  taskMinutes: number;
  /** Its unit check and Read and write are free. */
  free: boolean;
  file: string;
  hash: string;
  bytes: number;
};

export type NewCourse = {
  version: number;
  course: NewCourseId;
  /** Everyone is on it (false: a preview the app doesn't show yet). */
  live: boolean;
  /** The six levels, then the bonus level "Colloquial Spanish & Culture"
   * (levelPath "colloquial"). badge: what the website shows in place of
   * "Level N" ("Bonus"). The bonus level's lessons keep their progress
   * under the track "cosas-coloquiales" (NewLesson.home), its unit checks
   * under "colloquial", as on the website. */
  levels: { levelPath: string; label: string; badge?: string }[];
  units: NewUnit[];
};

export type CornerVersion = { title: string; text: string[]; english?: string; questions: [string, string[], number, string][]; prompt: string; model: string };

export type NewUnitData = {
  level: string;
  unit: number;
  /** Every lesson part with its warm-up, by the slug its progress is kept under. */
  parts: Record<string, Lesson>;
  check: Lesson | null;
  task: {
    slug: string;
    order: number;
    topics: Partial<Record<InterestTopic, Lesson>>;
    titles: Partial<Record<InterestTopic, string>>;
    videos: Partial<Record<InterestTopic, LessonVideo>>;
  } | null;
  /** "Just for you" under each lesson part: the previous unit's reading and writing, and a video per topic. */
  corner: { versions: Partial<Record<InterestTopic, CornerVersion>>; parts: Record<string, { videos: Partial<Record<InterestTopic, LessonVideo>>; order: number }> };
};

/** One step of the course: a lesson part, a unit check or a Read and write. */
export type NewStep = {
  key: string;
  kind: "lesson" | "check" | "task";
  /** "a1/3" */
  unit: string;
  /** The slug its progress is kept under. */
  slug: string;
  /** The track its progress is kept under ("a1"). */
  track: string;
  title: string;
  minutes: number;
  free: boolean;
};

const unitKey = (u: { level: string; unit: number }) => `${u.level}/${u.unit}`;

export function stepsOf(u: NewUnit): NewStep[] {
  const out: NewStep[] = [];
  for (const l of u.lessons)
    for (let p = 1; p <= l.parts; p++)
      out.push({
        key: `${l.slug}/${p}`,
        kind: "lesson",
        unit: unitKey(u),
        slug: p > 1 ? `${l.slug}--${p}` : l.slug,
        track: l.home,
        title: l.titles[p - 1] ?? l.titles[0],
        minutes: l.partMinutes,
        free: l.free,
      });
  if (u.check)
    out.push({ key: u.check, kind: "check", unit: unitKey(u), slug: u.check, track: u.level, title: u.spanishScreens ? `Prueba de la unidad ${u.unit}` : `Unit ${u.unit} check`, minutes: u.checkMinutes, free: u.free });
  if (u.task) out.push({ key: u.task, kind: "task", unit: unitKey(u), slug: u.task, track: u.level, title: u.spanishScreens ? "Lee y escribe" : "Read and write", minutes: u.taskMinutes, free: u.free });
  return out;
}

/** The website's page for a step ("/lessons/new/a1/greetings-pronouns-ser-1",
 * ".../unit-check/a1/1", ".../read-write/a1/1"). The website records a free
 * step's audio for a learner who isn't signed in when told the page they
 * are on (lib/speech.ts setSpeechPage; the website's freeLessonAudio.ts). */
export function stepPage(step: NewStep): string {
  if (step.kind === "lesson") {
    const [lesson, part] = step.key.split("/");
    return `/lessons/new/${step.track}/${lesson}${Number(part) > 1 ? `?part=${part}` : ""}`;
  }
  return `/lessons/new/${step.kind === "check" ? "unit-check" : "read-write"}/${step.unit}`;
}

export function allSteps(c: NewCourse): NewStep[] {
  return c.units.flatMap(stepsOf);
}

/** The step after this one in the course, or null at the very end. */
export function stepAfter(c: NewCourse, key: string): NewStep | null {
  const all = allSteps(c);
  const i = all.findIndex((s) => s.key === key);
  return i >= 0 ? all[i + 1] ?? null : null;
}

/** A level's very first lesson part (its unit 1, first lesson, part 1): where
 * a new learner starts. It asks fewer questions and counts as done when
 * finished (practiceCap.ts OPENING_LESSON_MAX), as on the website. */
export function isOpeningStep(c: NewCourse, key: string): boolean {
  const u = c.units.find((x) => x.unit === 1 && x.lessons[0] && `${x.lessons[0].slug}/1` === key);
  return !!u;
}

/** The opening step of a level ("a1"), or undefined if the course has none. */
export function openingStepOf(c: NewCourse, level: string): NewStep | undefined {
  const u = c.units.find((x) => x.level === level && x.unit === 1);
  return u ? stepsOf(u)[0] : undefined;
}

export function findStep(c: NewCourse, key: string): NewStep | undefined {
  return allSteps(c).find((s) => s.key === key);
}

export function unitOf(c: NewCourse, key: string): NewUnit | undefined {
  return c.units.find((u) => unitKey(u) === key);
}

export type Done = (s: NewStep) => boolean;

/** The step "Up next" offers, as on the website (NewCourseHome.tsx): the
 * first one not done, counted from the furthest unit whose lessons are at
 * least half done, so a learner who came from the current course starts
 * where they really are. */
export function firstStepToDo(c: NewCourse, done: Done): NewStep | undefined {
  const units = c.units.map(stepsOf);
  let from = 0;
  units.forEach((steps, i) => {
    const lessons = steps.filter((s) => s.kind === "lesson");
    if (lessons.length && lessons.filter(done).length * 2 >= lessons.length) from = i;
  });
  return units.slice(from).flat().find((s) => !done(s)) ?? units.flat().find((s) => !done(s));
}

/** Every track the course keeps progress under. */
export function tracksOf(c: NewCourse): string[] {
  return [...new Set(allSteps(c).map((s) => s.track))];
}

/** The lesson behind a step, from its unit's data (a Read and write in the given topic). */
export function lessonOfStep(data: NewUnitData, step: NewStep, topic?: InterestTopic): Lesson | undefined {
  if (step.kind === "lesson") return data.parts[step.slug];
  if (step.kind === "check") return data.check ?? undefined;
  const topics = data.task?.topics ?? {};
  return (topic && topics[topic]) || topics["daily-life"] || Object.values(topics)[0];
}
