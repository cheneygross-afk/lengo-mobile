// Synced from cheneygross-afk/lengo:src/lib/grammar/pt-drills.ts by scripts/sync-content.mjs -- edit it there, not here.
import type { DrillSet } from "./drill-types";
import { PT_A1_DRILLS } from "./pt-drills-a1";
import { PT_A2_DRILLS } from "./pt-drills-a2";
import { PT_B1_DRILLS } from "./pt-drills-b1";
import { PT_B2_DRILLS } from "./pt-drills-b2";
import { PT_C1_DRILLS } from "./pt-drills-c1";
import { PT_C2_DRILLS } from "./pt-drills-c2";

// Practice drills for every Portuguese grammar guide, keyed by guide slug.
export const PT_DRILLS: DrillSet = {
  ...PT_A1_DRILLS,
  ...PT_A2_DRILLS,
  ...PT_B1_DRILLS,
  ...PT_B2_DRILLS,
  ...PT_C1_DRILLS,
  ...PT_C2_DRILLS,
};
