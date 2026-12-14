// Synced from cheneygross-afk/lengo:src/lib/lessons/ja/fixes.ts by scripts/sync-content.mjs -- edit it there, not here.
import { KANA_FIXES, KANA_GOALS } from "./fixes/kana";
import { A1_FIXES, A1_GOALS } from "./fixes/a1";
import { A2_FIXES, A2_GOALS } from "./fixes/a2";
import { B1_FIXES, B1_GOALS } from "./fixes/b1";
import { B2_FIXES, B2_GOALS } from "./fixes/b2";
import { C1_FIXES, C1_GOALS } from "./fixes/c1";
import { C2_FIXES, C2_GOALS } from "./fixes/c2";
import { C2X_FIXES, C2X_GOALS } from "./fixes/c2x";
export { KANA_CHECK } from "./fixes/kana";
export const JA_LESSON_FIXES = { ...KANA_FIXES, ...A1_FIXES, ...A2_FIXES, ...B1_FIXES, ...B2_FIXES, ...C1_FIXES, ...C2_FIXES, ...C2X_FIXES };
export const JA_GOALS = { ...KANA_GOALS, ...A1_GOALS, ...A2_GOALS, ...B1_GOALS, ...B2_GOALS, ...C1_GOALS, ...C2_GOALS, ...C2X_GOALS };
