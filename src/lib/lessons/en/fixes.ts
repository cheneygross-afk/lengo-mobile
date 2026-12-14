// Synced from cheneygross-afk/lengo:src/lib/lessons/en/fixes.ts by scripts/sync-content.mjs -- edit it there, not here.
import { A1_FIXES, A1_GOALS } from "./fixes/a1";
import { A2_FIXES, A2_GOALS } from "./fixes/a2";
import { B1_FIXES, B1_GOALS } from "./fixes/b1";
import { B2_FIXES, B2_GOALS } from "./fixes/b2";
import { C1_FIXES, C1_GOALS } from "./fixes/c1";
import { C2_FIXES, C2_GOALS } from "./fixes/c2";
import type { Op } from "./patch";
export const EN_LESSON_FIXES: Record<string, Op> = { ...A1_FIXES, ...A2_FIXES, ...B1_FIXES, ...B2_FIXES, ...C1_FIXES, ...C2_FIXES };
export const EN_GOALS: Record<string, string> = { ...A1_GOALS, ...A2_GOALS, ...B1_GOALS, ...B2_GOALS, ...C1_GOALS, ...C2_GOALS };
