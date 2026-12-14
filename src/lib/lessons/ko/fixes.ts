// Synced from cheneygross-afk/lengo:src/lib/lessons/ko/fixes.ts by scripts/sync-content.mjs -- edit it there, not here.
export { HANGUL_CHECK } from "./fixes/hangul";
import { HANGUL_FIXES, HANGUL_GOALS } from "./fixes/hangul";
import { A1_FIXES, A1_GOALS } from "./fixes/a1";
import { A2_FIXES, A2_GOALS } from "./fixes/a2";
import { B1_FIXES, B1_GOALS } from "./fixes/b1";
import { B2_FIXES, B2_GOALS } from "./fixes/b2";
import { C1_FIXES, C1_GOALS } from "./fixes/c1";
import { C2_FIXES, C2_GOALS } from "./fixes/c2";
import { C2X_FIXES, C2X_GOALS } from "./fixes/c2x";
import { CULTURE_FIXES, CULTURE_GOALS } from "./fixes/culture";
import type { Op } from "./patch";
export const KO_LESSON_FIXES: Record<string, Op> = { ...HANGUL_FIXES, ...A1_FIXES, ...A2_FIXES, ...B1_FIXES, ...B2_FIXES, ...C1_FIXES, ...C2_FIXES, ...C2X_FIXES, ...CULTURE_FIXES };
export const KO_GOALS: Record<string, string> = { ...HANGUL_GOALS, ...A1_GOALS, ...A2_GOALS, ...B1_GOALS, ...B2_GOALS, ...C1_GOALS, ...C2_GOALS, ...C2X_GOALS, ...CULTURE_GOALS };
