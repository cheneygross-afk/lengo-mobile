// What a unit of a course looks like (types only). The website's units.ts
// also builds the older Spanish course's units from its lesson files; that
// course is gone from the app (2026-12-13), so this is the app's own file
// now, no longer synced (scripts/sync-content.mjs leaves it alone). The
// Spanish course's units come from its outline instead (newCourseOutline.ts);
// the other courses' levels carry theirs (remoteLevels.ts, registry.ts).
import type { Lesson } from "./types";

export type CourseUnit = {
  /** Stable id: "<levelPath>-<slug of its first lesson>". */
  id: string;
  levelPath: string;
  /** 1-based within the level. */
  number: number;
  /** "Ser vs. estar" */
  title: string;
  /** "Unit 3 · Ser vs. estar" */
  label: string;
  description: string;
  /** The unit's required lessons, in course order. */
  required: Lesson[];
  /** Its optional Extra Practice lessons, in course order. */
  optional: Lesson[];
};

/** A unit without its lesson objects (a downloaded level lists its units this way). */
export type UnitOutline = Omit<CourseUnit, "required" | "optional"> & {
  requiredSlugs: string[];
  optionalSlugs: string[];
};
