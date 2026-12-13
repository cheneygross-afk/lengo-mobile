// The new Spanish course (6 levels x 7 units), downloaded from the website
// instead of carried inside the app, so every change to the course reaches
// the app as soon as the website deploys it (no app update).
//
// The website writes it before every build (lengo:
// scripts/build-app-new-courses.ts), built by the same code as its own
// lesson pages (lengo: src/lib/lessons/es-redesign/steps.ts):
//
//   https://deependlanguages.com/app-content/v1/new/es/course.json   the outline
//   https://deependlanguages.com/app-content/v1/new/es/<level>-<unit>.json
//
// The outline is asked for each time the app starts (and kept, so the
// course opens offline). A unit is downloaded the first time it's opened
// and kept on the phone; it's downloaded again only when its hash in the
// outline changes.
//
// This is the only Spanish course the app shows (the older one was retired
// on 2026-12-13). So that it is there from the very first launch, even
// offline, the app carries a copy of the outline and of Beginner Unit 1
// (new-course-bundled/, refreshed by scripts/bundle-new-course.mjs before
// a store build): it is used only until the website's copy arrives.
//
// Progress is kept under the same tracks and slugs as the
// website ("a1", "x" and "x--2" for a lesson's second part), so it lines
// up both ways.
import { Directory, File, Paths } from "expo-file-system";
import type { Lesson } from "./types";
import type { InterestTopic } from "../interests";
import { readJSON, writeJSON } from "../storage/asyncStore";

const ORIGIN = "https://deependlanguages.com/app-content/v1/new";

import type { NewCourse, NewCourseId, NewStep, NewUnit, NewUnitData } from "./newCourseOutline";
export * from "./newCourseOutline";

// ---------- downloads ----------

const OUTLINE_WAIT_MS = 8000;
const courseKey = (course: NewCourseId) => `deepend-new-course-v1-${course}`;
const keptKey = (course: NewCourseId) => `deepend-new-course-units-v1-${course}`;
const courseOnce = new Map<NewCourseId, Promise<NewCourse | null>>();
const memory = new Map<string, { hash: string; data: NewUnitData }>();

function validCourse(d: unknown): d is NewCourse {
  const c = d as NewCourse | null;
  return !!c && Array.isArray(c.units) && c.units.length > 0 && Array.isArray(c.levels);
}

// The copy the app carries (see the top of this file). Units by file name.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const BUNDLED_COURSE: unknown = require("./new-course-bundled/course.json");
const BUNDLED_UNITS: Record<string, () => unknown> = {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  "a1-1.json": () => require("./new-course-bundled/a1-1.json"),
};

function bundledCourse(course: NewCourseId): NewCourse | null {
  return course === "es" && validCourse(BUNDLED_COURSE) ? BUNDLED_COURSE : null;
}

/** The unit as the app carries it: only the copy that matches the outline's
 * hash, unless `stale` (offline with nothing newer on the phone). */
function bundledUnit(course: NewCourseId, u: NewUnit, stale = false): NewUnitData | null {
  const read = course === "es" ? BUNDLED_UNITS[u.file] : undefined;
  if (!read) return null;
  if (!stale && bundledCourse(course)?.units.find((x) => x.file === u.file)?.hash !== u.hash) return null;
  const data = read();
  return validUnit(data) ? data : null;
}

/** The outline on the phone, without asking the website: the kept copy, or
 * the one the app carries when nothing has been kept yet. */
export function keptCourse(course: NewCourseId = "es"): Promise<NewCourse | null> {
  return readJSON<NewCourse | null>(courseKey(course), null).then(
    (c) => (validCourse(c) ? c : bundledCourse(course)),
    () => bundledCourse(course),
  );
}

/** The course outline: asked of the website once per app run and kept on the
 * phone, so it opens offline too. Offline with nothing kept, it is the copy
 * the app carries, so it is null only if that copy can't be read. */
export function loadNewCourse(course: NewCourseId = "es"): Promise<NewCourse | null> {
  let pending = courseOnce.get(course);
  if (!pending) {
    pending = (async () => {
      // A connection that neither answers nor fails would leave Lessons
      // and the first lesson on a spinner: after a few seconds the copy on
      // the phone is used, and the website is asked again next time.
      const stop = new AbortController();
      const timer = setTimeout(() => stop.abort(), OUTLINE_WAIT_MS);
      try {
        const res = await fetch(`${ORIGIN}/${course}/course.json`, { headers: { "Cache-Control": "no-cache" }, signal: stop.signal });
        if (res.ok) {
          const body: unknown = await res.json();
          if (validCourse(body)) {
            await writeJSON(courseKey(course), body);
            return body;
          }
        }
      } catch {
        // offline: the kept copy
      } finally {
        clearTimeout(timer);
      }
      courseOnce.delete(course);
      return keptCourse(course);
    })();
    courseOnce.set(course, pending);
  }
  return pending;
}

function unitFile(course: NewCourseId, file: string): File {
  const dir = new Directory(Paths.document, "new-course", course);
  dir.create({ intermediates: true, idempotent: true });
  return new File(dir, file);
}

function validUnit(d: unknown): d is NewUnitData {
  const u = d as NewUnitData | null;
  return !!u && typeof u.parts === "object" && !!u.parts && !!u.corner;
}

/** Thrown when a unit has never been downloaded and can't be fetched now. */
export class UnitUnavailableError extends Error {
  constructor() {
    super("This unit needs an internet connection the first time you open it.");
    this.name = "UnitUnavailableError";
  }
}

/** One unit's steps, from the phone when the kept copy is current, else downloaded. */
export async function loadNewUnit(u: NewUnit, course: NewCourseId = "es"): Promise<NewUnitData> {
  const mem = memory.get(`${course}/${u.file}`);
  if (mem && mem.hash === u.hash) return mem.data;
  const kept = await readJSON<Record<string, string>>(keptKey(course), {});
  const file = unitFile(course, u.file);
  if (kept[u.file] === u.hash && file.exists) {
    try {
      const data: unknown = JSON.parse(await file.text());
      if (validUnit(data)) {
        memory.set(`${course}/${u.file}`, { hash: u.hash, data });
        return data;
      }
    } catch {
      // damaged: download it again
    }
  }
  // Beginner Unit 1 as the app carries it, while it is still the current one: no download needed.
  const carried = bundledUnit(course, u);
  if (carried) {
    memory.set(`${course}/${u.file}`, { hash: u.hash, data: carried });
    return carried;
  }
  try {
    const res = await fetch(`${ORIGIN}/${course}/${u.file}?h=${u.hash}`);
    if (!res.ok) throw new Error(`unit ${u.file}: HTTP ${res.status}`);
    const text = await res.text();
    const data: unknown = JSON.parse(text);
    if (!validUnit(data)) throw new Error(`unit ${u.file}: unexpected content`);
    memory.set(`${course}/${u.file}`, { hash: u.hash, data });
    try {
      file.write(text);
      await writeJSON(keptKey(course), { ...(await readJSON<Record<string, string>>(keptKey(course), {})), [u.file]: u.hash });
    } catch {
      // Couldn't keep it (storage full): it still opens this time.
    }
    return data;
  } catch (e) {
    // Offline with an older copy on the phone: better than nothing.
    if (file.exists) {
      try {
        const data: unknown = JSON.parse(await file.text());
        if (validUnit(data)) return data;
      } catch {
        // fall through
      }
    }
    // ...or the copy the app carries, even if the website has a newer one.
    const old = bundledUnit(course, u, true);
    if (old) return old;
    throw e instanceof Error && /HTTP|unexpected/.test(e.message) ? e : new UnitUnavailableError();
  }
}

/** Downloads the units around the learner's place in the background, so the next ones open instantly and offline. */
export function prefetchUnits(c: NewCourse, units: NewUnit[]): void {
  void (async () => {
    for (const u of units) {
      try {
        await loadNewUnit(u, c.course);
      } catch {
        return;
      }
    }
  })();
}

export type Maps = Record<string, Record<string, boolean>>;

const CARRIED_KEY = "deepend-new-course-carried";

/** A lesson finished in the current course is one lesson there and may be
 * two parts here: its later parts count as done too. Once per device, as
 * the website does once per browser. */
export async function carryOver(c: NewCourse, maps: Maps): Promise<Maps> {
  if (await readJSON<boolean>(CARRIED_KEY, false)) return maps;
  const out: Maps = { ...maps };
  for (const u of c.units)
    for (const l of u.lessons) {
      if (l.parts < 2 || !out[l.home]?.[l.slug]) continue;
      const m = { ...out[l.home] };
      for (let p = 2; p <= l.parts; p++) m[`${l.slug}--${p}`] = true;
      out[l.home] = m;
      await writeJSON(`deepend-${l.home}-completed`, m);
    }
  await writeJSON(CARRIED_KEY, true);
  return out;
}

