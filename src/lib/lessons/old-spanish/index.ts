// The older Spanish course (A1-C2 + Cosas Coloquiales) as the app's
// JavaScript carries it: every lesson's title, number, unit tags and so
// on, but no teaching sections or questions (skeleton.json, written by
// scripts/build-old-spanish-skeleton.ts). metro.config.js points the
// imports of lessons/a1.ts ... c1c2-cosas-coloquiales.ts here, so the
// lesson lists, units and progress work as before without about 27 MB of
// lesson text in the app. A lesson's sections and questions are filled in
// from the website by load.ts before it is shown.
import type { Lesson } from "../types";

export type OldSpanishLevel = "a1" | "a2" | "b1" | "b2" | "c1" | "c2" | "cosas-coloquiales";

// eslint-disable-next-line @typescript-eslint/no-require-imports
const raw = require("./skeleton.json") as Record<OldSpanishLevel, Omit<Lesson, "sections" | "exercises">[]>;

function level(key: OldSpanishLevel): Lesson[] {
  return (raw[key] ?? []).map((l) => ({ ...l, sections: [], exercises: [] }));
}

export const SKELETON: Record<OldSpanishLevel, Lesson[]> = {
  a1: level("a1"),
  a2: level("a2"),
  b1: level("b1"),
  b2: level("b2"),
  c1: level("c1"),
  c2: level("c2"),
  "cosas-coloquiales": level("cosas-coloquiales"),
};
