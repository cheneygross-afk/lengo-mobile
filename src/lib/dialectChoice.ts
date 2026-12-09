// App storage for the learner's dialect choices (phrase of the day, see
// src/lib/dialects). The website's src/lib/dialectChoice.ts does the same:
// AsyncStorage on the device, and the account's auth user_metadata
// (DIALECTS_METADATA_KEY) so web and app share the choice. Newest wins.
import { supabase } from "@/lib/supabase/client";
import { readJSON, writeJSON } from "@/lib/storage/asyncStore";
import { DIALECTS_METADATA_KEY, DIALECTS_STORAGE_KEY, normalizeChoices, type DialectChoices } from "@/lib/dialects";

type Stored = { choices: DialectChoices; updatedAt: number };

function normalizeStored(raw: unknown): Stored {
  if (!raw || typeof raw !== "object") return { choices: {}, updatedAt: 0 };
  const r = raw as Record<string, unknown>;
  return { choices: normalizeChoices(r.choices), updatedAt: typeof r.updatedAt === "number" ? r.updatedAt : 0 };
}

async function pushToCloud(s: Stored): Promise<void> {
  try {
    const { data } = await supabase.auth.getUser();
    if (!data.user) return;
    await supabase.auth.updateUser({ data: { [DIALECTS_METADATA_KEY]: s } });
  } catch {
    // The device copy still holds the change.
  }
}

/** The device copy merged with the account's (newest wins). */
export async function loadDialectChoices(): Promise<DialectChoices> {
  const local = normalizeStored(await readJSON<unknown>(DIALECTS_STORAGE_KEY, null));
  try {
    const { data } = await supabase.auth.getUser();
    if (data.user) {
      const cloud = normalizeStored(data.user.user_metadata?.[DIALECTS_METADATA_KEY]);
      if (cloud.updatedAt > local.updatedAt) {
        await writeJSON(DIALECTS_STORAGE_KEY, cloud);
        return cloud.choices;
      }
      if (local.updatedAt > cloud.updatedAt) void pushToCloud(local);
    }
  } catch {
    // Offline: the device copy is enough.
  }
  return local.choices;
}

export async function setDialectChoice(course: string, dialectId: string): Promise<void> {
  const local = normalizeStored(await readJSON<unknown>(DIALECTS_STORAGE_KEY, null));
  const next: Stored = { choices: { ...local.choices, [course]: dialectId }, updatedAt: Date.now() };
  await writeJSON(DIALECTS_STORAGE_KEY, next);
  void pushToCloud(next);
}
