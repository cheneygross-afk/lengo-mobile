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
// outline changes. Progress is kept under the same tracks and slugs as the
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

const courseKey = (course: NewCourseId) => `deepend-new-course-v1-${course}`;
const keptKey = (course: NewCourseId) => `deepend-new-course-units-v1-${course}`;
const courseOnce = new Map<NewCourseId, Promise<NewCourse | null>>();
const memory = new Map<string, { hash: string; data: NewUnitData }>();

function validCourse(d: unknown): d is NewCourse {
  const c = d as NewCourse | null;
  return !!c && Array.isArray(c.units) && c.units.length > 0 && Array.isArray(c.levels);
}

/** The kept outline, without asking the website. */
export function keptCourse(course: NewCourseId = "es"): Promise<NewCourse | null> {
  return readJSON<NewCourse | null>(courseKey(course), null).then((c) => (validCourse(c) ? c : null));
}

/** The course outline: asked of the website once per app run and kept on the
 * phone, so it opens offline too. null only when it has never been fetched
 * and can't be now. */
export function loadNewCourse(course: NewCourseId = "es"): Promise<NewCourse | null> {
  let pending = courseOnce.get(course);
  if (!pending) {
    pending = (async () => {
      try {
        const res = await fetch(`${ORIGIN}/${course}/course.json`, { headers: { "Cache-Control": "no-cache" } });
        if (res.ok) {
          const body: unknown = await res.json();
          if (validCourse(body)) {
            await writeJSON(courseKey(course), body);
            return body;
          }
        }
      } catch {
        // offline: the kept copy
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

