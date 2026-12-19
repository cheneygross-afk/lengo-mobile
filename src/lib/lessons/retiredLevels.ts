// Modules the app no longer offers: the older culture modules of the
// French, German and Italian courses ("fr/culture", "de/culture",
// "it/culture"). Each course's bonus level ("fr/colloquial" ...) replaced
// them, as on the website's course pages (/lessons/<course>/new).
//
// The level lists (lessons/french.ts, german.ts, italian.ts) simply don't
// name them any more. The study tools' data (src/lib/fr-tools, de-tools,
// it-tools) is synced from the website, which still carries the older
// modules' lessons, vocabulary and writing tasks, so the screens that read
// it ask here what to leave out. Nothing a learner saved under these paths
// is deleted; it just isn't listed.

/** Per course, the study-tool level paths that are no longer offered. */
const RETIRED_TOOL_PATHS: Record<string, readonly string[]> = {
  fr: ["culture"],
  de: ["culture"],
  it: ["culture"],
};

/** True for a study-tool level path ("culture") the course no longer offers. */
export function isRetiredToolLevel(course: string, path: string): boolean {
  return RETIRED_TOOL_PATHS[course]?.includes(path) ?? false;
}

/** The levels of a course's study tools that are still offered. */
export function offeredToolLevels<T extends { path: string }>(course: string, levels: readonly T[]): T[] {
  return levels.filter((l) => !isRetiredToolLevel(course, l.path));
}

/** True for a lesson levelPath ("fr/culture") of a module the app no longer offers. */
export function isRetiredLevelPath(levelPath: string | undefined | null): boolean {
  if (!levelPath) return false;
  const [course, path, ...rest] = levelPath.split("/");
  return rest.length === 0 && !!path && isRetiredToolLevel(course, path);
}
