// Talk with Luz, the AI conversation partner: the app side of the
// website's /api/talk (lengo src/app/api/talk/route.ts). The levels,
// openers and limits are copied from lengo src/lib/talk/partner.ts; keep
// them in step. Open to learners whose plan covers Spanish (the website
// checks again on every message, lengo src/lib/talk/access.ts).
import { supabase } from "@/lib/supabase/client";
import { APP_WEBSITE } from "@/lib/appVariant";

export const PARTNER_NAME = "Luz";

// Plain level names only: no A1-C2 codes in learner-facing text.
export const TALK_LEVELS = [
  { id: "beginner", name: "Beginner" },
  { id: "elementary", name: "Elementary" },
  { id: "intermediate", name: "Intermediate" },
  { id: "upper", name: "Upper Intermediate" },
  { id: "advanced", name: "Advanced" },
  { id: "mastery", name: "Mastery" },
] as const;
export type TalkLevel = (typeof TALK_LEVELS)[number]["id"];

export function isTalkLevel(v: unknown): v is TalkLevel {
  return TALK_LEVELS.some((l) => l.id === v);
}

export type TalkReply = {
  reply: string;
  translation: string;
  correction: { fixed: string; note: string } | null;
};
export type TalkTurn = { role: "learner" | "partner"; text: string };

export const MAX_TURNS_SENT = 12;
export const MAX_LEARNER_CHARS = 400;

/** Luz's opening line for each level, so the first screen costs nothing. */
export const OPENERS: Record<TalkLevel, TalkReply> = {
  beginner: { reply: "¡Hola! Me llamo Luz. ¿Cómo te llamas?", translation: "Hi! My name is Luz. What's your name?", correction: null },
  elementary: { reply: "¡Hola! Soy Luz, de Medellín. ¿Qué vas a hacer este fin de semana?", translation: "Hi! I'm Luz, from Medellín. What are you going to do this weekend?", correction: null },
  intermediate: { reply: "¡Hola! Soy Luz. Hoy en el café pasó algo muy chistoso. Pero primero, cuéntame: ¿qué tal tu día?", translation: "Hi! I'm Luz. Something really funny happened at the café today. But first, tell me: how was your day?", correction: null },
  upper: { reply: "¡Qué bueno verte por aquí! Soy Luz. Si pudieras vivir en cualquier ciudad del mundo, ¿cuál elegirías y por qué?", translation: "Great to see you here! I'm Luz. If you could live in any city in the world, which would you choose and why?", correction: null },
  advanced: { reply: "¡Hola! Soy Luz. Estoy leyendo una novela de misterio que no me deja dormir. ¿Qué es lo último que te atrapó así, un libro, una serie, lo que sea?", translation: "Hi! I'm Luz. I'm reading a mystery novel that won't let me sleep. What's the last thing that hooked you like that, a book, a series, anything?", correction: null },
  mastery: { reply: "¡Quiubo! Soy Luz. Hoy amanecí con ganas de polemizar: ¿tú crees que el café sabe mejor en taza o en vaso de cartón? Defiende tu postura.", translation: "Hey there! I'm Luz. I woke up today in the mood to argue: do you think coffee tastes better in a mug or a paper cup? Defend your position.", correction: null },
};

export type TalkResult = { ok: true; reply: TalkReply } | { ok: false; error: "limit" | "plan" | "signin" | "unavailable" | "offline" };

/** `topic`: a Learn Spanish by topic slug; the website keeps Luz on that subject. */
export async function askLuz(level: TalkLevel, turns: TalkTurn[], topic?: string): Promise<TalkResult> {
  try {
    const { data } = await supabase.auth.getSession();
    const token = data.session?.access_token;
    if (!token) return { ok: false, error: "signin" };
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 35000);
    const res = await fetch(`${APP_WEBSITE}/api/talk`, {
      method: "POST",
      headers: { "content-type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ level, turns: turns.slice(-MAX_TURNS_SENT), ...(topic ? { topic } : {}) }),
      signal: controller.signal,
    }).finally(() => clearTimeout(timer));
    const json = (await res.json().catch(() => null)) as { ok?: boolean; reply?: TalkReply; error?: string } | null;
    if (json?.ok && json.reply && typeof json.reply.reply === "string") return { ok: true, reply: json.reply };
    const e = json?.error;
    return { ok: false, error: e === "limit" || e === "plan" || e === "signin" ? e : "unavailable" };
  } catch {
    return { ok: false, error: "offline" };
  }
}
