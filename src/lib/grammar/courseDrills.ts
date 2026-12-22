// The practice drills of the other courses' grammar guides (synced from the
// website: ./<course>-drills.ts, see ./drill-types.ts), loaded on demand
// like the guides themselves. The Spanish drills (./drills.ts) are
// imported directly by the Spanish guide screen.
import type { DrillSet } from "./drill-types";

export type DrillCourse = "fr" | "it" | "pt" | "de" | "ko";

const LOADERS: Record<DrillCourse, () => Promise<DrillSet>> = {
  fr: () => import("./fr-drills").then((m) => m.FR_DRILLS),
  it: () => import("./it-drills").then((m) => m.IT_DRILLS),
  pt: () => import("./pt-drills").then((m) => m.PT_DRILLS),
  de: () => import("./de-drills").then((m) => m.DE_DRILLS),
  ko: () => import("./ko-drills").then((m) => m.KO_DRILLS),
};

const cache = new Map<DrillCourse, Promise<DrillSet>>();

/** The course's drills by guide slug; an empty set for a course without drills yet. */
export function loadCourseDrills(course: string): Promise<DrillSet> {
  if (!(course in LOADERS)) return Promise.resolve({});
  const key = course as DrillCourse;
  let pending = cache.get(key);
  if (!pending) {
    pending = LOADERS[key]();
    pending.catch(() => cache.delete(key));
    cache.set(key, pending);
  }
  return pending;
}
