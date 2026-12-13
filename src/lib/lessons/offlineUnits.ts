// "Download for offline" for a unit of the new Spanish course: the unit's
// lesson data (lessons/newCourse.ts already keeps it on the phone once
// it's opened) and every audio clip its lessons play (lib/speech.ts keeps
// clips in the app's cache folder). After a download the unit's lessons
// open and play with no connection.
//
// Which units are downloaded is remembered here, per unit file and the
// content hash it was downloaded at, so a unit the website has since
// changed shows as needing an update. The clips live in the phone's cache
// folder: if the phone runs very low on space it may clear them, and they
// then download again the next time the lesson is opened online.
import type { Lesson } from "./types";
import type { NewCourse, NewUnit, NewUnitData } from "./newCourseOutline";
import { loadNewUnit } from "./newCourse";
import { readJSON, writeJSON } from "../storage/asyncStore";
import { exerciseSpeech, textSpeech } from "../lessonAudio";
import { downloadSpeech, removeDownloadedSpeech, SPANISH_LANG, type SpeechItem, type SpeechLang } from "../speech";
import { isSpanishText, loadSpanishVoiceLists } from "../spanishVoice";

const KEY = "deepend-offline-units-v1";

export type OfflineUnit = { hash: string; at: number; clips: number; saved: number };
export type OfflineUnits = Record<string, OfflineUnit>;

const id = (c: NewCourse, u: NewUnit) => `${c.course}/${u.file}`;

export function readOfflineUnits(): Promise<OfflineUnits> {
  return readJSON<OfflineUnits>(KEY, {}).then((v) => (v && typeof v === "object" ? v : {}));
}

/** "downloaded", "update" (the website changed the unit since) or null. */
export function offlineState(all: OfflineUnits, c: NewCourse, u: NewUnit): "downloaded" | "update" | null {
  const row = all[id(c, u)];
  if (!row) return null;
  return row.hash === u.hash ? "downloaded" : "update";
}

/** Everything a lesson can say (the lesson screen's own list, for a whole lesson). */
function lessonSpeech(lesson: Lesson, lang: SpeechLang): SpeechItem[] {
  const out: SpeechItem[] = [...textSpeech(lesson.title, lang)];
  if (lesson.summary) out.push(...textSpeech(lesson.summary, lang));
  for (const section of lesson.sections ?? []) {
    out.push(...textSpeech(section.heading, lang));
    for (const text of section.body ?? []) out.push(...textSpeech(text, lang));
    for (const ex of section.examples ?? []) {
      out.push(...textSpeech(ex.es, lang, true));
      if (ex.en && isSpanishText(ex.en)) out.push(...textSpeech(ex.en, lang));
    }
    for (const exercise of section.checkpoint ?? []) out.push(...exerciseSpeech(exercise, lang));
  }
  for (const exercise of lesson.exercises ?? []) out.push(...exerciseSpeech(exercise, lang));
  return out;
}

/** Every clip a unit's lessons, check, Read and write and "Just for you" can play. */
function unitSpeech(data: NewUnitData, lang: SpeechLang): SpeechItem[] {
  const lessons: Lesson[] = [...Object.values(data.parts)];
  if (data.check) lessons.push(data.check);
  for (const l of Object.values(data.task?.topics ?? {})) if (l) lessons.push(l);
  const out: SpeechItem[] = [];
  for (const l of lessons) {
    try {
      out.push(...lessonSpeech(l, lang));
    } catch {
      // An unexpected shape in one lesson doesn't stop the rest.
    }
  }
  for (const v of Object.values(data.corner?.versions ?? {})) {
    if (!v) continue;
    for (const line of v.text ?? []) out.push(...textSpeech(line, lang, true));
  }
  // One of each.
  const seen = new Set<string>();
  return out.filter((i) => {
    const k = `${i.lang}|${i.raw ? "r" : ""}|${i.text}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

async function speechOf(c: NewCourse, u: NewUnit): Promise<SpeechItem[]> {
  await loadSpanishVoiceLists().catch(() => {});
  return unitSpeech(await loadNewUnit(u, c.course), SPANISH_LANG);
}

/**
 * Downloads a unit: its lessons, then their audio. onProgress(done, total)
 * counts audio clips. Throws when the unit's lessons can't be fetched (no
 * connection); a few clips failing still counts as downloaded, with
 * `saved` short of `clips`.
 */
export async function downloadUnit(
  c: NewCourse,
  u: NewUnit,
  onProgress?: (done: number, total: number) => void,
  cancelled: () => boolean = () => false
): Promise<OfflineUnit | null> {
  const items = await speechOf(c, u);
  const { saved, total } = await downloadSpeech(items, onProgress, cancelled);
  if (cancelled()) return null;
  const row: OfflineUnit = { hash: u.hash, at: Date.now(), clips: total, saved };
  await writeJSON(KEY, { ...(await readOfflineUnits()), [id(c, u)]: row });
  return row;
}

/** Removes a unit's download: its audio leaves the phone (clips another
 * downloaded unit also plays stay). The lesson data itself is small and
 * stays, as it does for any unit that has been opened. */
export async function removeUnitDownload(c: NewCourse, u: NewUnit): Promise<void> {
  const all = await readOfflineUnits();
  const rest: OfflineUnits = { ...all };
  delete rest[id(c, u)];
  await writeJSON(KEY, rest);
  try {
    const items = await speechOf(c, u);
    const keep: SpeechItem[] = [];
    for (const other of c.units) {
      if (other !== u && rest[id(c, other)]) keep.push(...(await speechOf(c, other).catch(() => [])));
    }
    await removeDownloadedSpeech(items, keep);
  } catch {
    // The unit's data isn't on the phone any more: nothing to clear by name.
  }
}
