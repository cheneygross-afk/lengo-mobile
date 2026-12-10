// The French, German, Portuguese, Italian and Korean stories, downloaded
// from the website instead of built into the app (app review 2026-12-10:
// they were about 11 MB of the app's JavaScript, and a new story only
// reached phones with an app update). The website writes one file per
// course in prebuild (lengo scripts/build-app-stories.ts):
//
//   <origin>/stories/index.json      { fr: hash, de: hash, ... }
//   <origin>/stories/<course>.json   { hash, levels, glosses }
//
// The first open downloads the course's file and keeps it on the phone;
// later opens use the kept copy at once and fetch a newer one behind it
// when the hash has changed, for next time. Offline with nothing kept, the
// caller's load fails and the screen says the stories need a connection.
import { Directory, File, Paths } from "expo-file-system";
import type { Story, StoryGloss } from "./types";

const ORIGIN = "https://deependlanguages.com/app-content/v1/stories";

export type StoryCourseId = "fr" | "de" | "pt" | "it" | "ko";

export type RemoteStoryLevel = { path: string; label: string; stories: Story[] } & Record<string, unknown>;

type Body = { hash: string; levels: RemoteStoryLevel[]; glosses: Record<string, StoryGloss[]> };

function keptFile(course: StoryCourseId): File {
  const dir = new Directory(Paths.document, "stories");
  dir.create({ intermediates: true, idempotent: true });
  return new File(dir, `${course}.json`);
}

function valid(d: unknown): d is Body {
  const b = d as Body | null;
  return !!b && typeof b.hash === "string" && Array.isArray(b.levels) && b.levels.length > 0 && !!b.glosses && typeof b.glosses === "object";
}

async function readKept(course: StoryCourseId): Promise<Body | null> {
  try {
    const f = keptFile(course);
    if (!f.exists) return null;
    const data: unknown = JSON.parse(await f.text());
    return valid(data) ? data : null;
  } catch {
    return null;
  }
}

async function download(course: StoryCourseId, hash?: string): Promise<Body> {
  const res = await fetch(`${ORIGIN}/${course}.json${hash ? `?h=${hash}` : ""}`);
  if (!res.ok) throw new Error(`stories ${course}: HTTP ${res.status}`);
  const text = await res.text();
  const data: unknown = JSON.parse(text);
  if (!valid(data)) throw new Error(`stories ${course}: unexpected content`);
  try {
    keptFile(course).write(text);
  } catch {
    // Couldn't keep it (storage full): the stories still open this time.
  }
  return data;
}

async function latestHash(course: StoryCourseId): Promise<string | null> {
  try {
    const res = await fetch(`${ORIGIN}/index.json`, { headers: { "Cache-Control": "no-cache" } });
    if (!res.ok) return null;
    const index = (await res.json()) as Record<string, string>;
    return typeof index[course] === "string" ? index[course] : null;
  } catch {
    return null;
  }
}

/** A course's story levels and a gloss lookup, kept copy first. */
export async function loadRemoteStories<L>(course: StoryCourseId): Promise<{ levels: L[]; glosses: (slug: string) => StoryGloss[] }> {
  let body = await readKept(course);
  if (body) {
    const kept = body;
    void latestHash(course)
      .then((h) => (h && h !== kept.hash ? download(course, h) : null))
      .catch(() => {});
  } else {
    body = await download(course, (await latestHash(course)) ?? undefined);
  }
  const glosses = body.glosses;
  return { levels: body.levels as unknown as L[], glosses: (slug) => glosses[slug] ?? [] };
}
