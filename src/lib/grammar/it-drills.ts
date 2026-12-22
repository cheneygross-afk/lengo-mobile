// Synced from cheneygross-afk/lengo:src/lib/grammar/it-drills.ts by scripts/sync-content.mjs -- edit it there, not here.
import type { DrillSet } from "./drill-types";
import { IT_A1_DRILLS } from "./it-drills-a1";
import { IT_A2_DRILLS } from "./it-drills-a2";
import { IT_B1_DRILLS } from "./it-drills-b1";
import { IT_B2_DRILLS } from "./it-drills-b2";
import { IT_C1_DRILLS } from "./it-drills-c1";
import { IT_C2_DRILLS } from "./it-drills-c2";

// Practice drills for every Italian grammar guide, keyed by guide slug.
export const IT_DRILLS: DrillSet = {
  ...IT_A1_DRILLS,
  ...IT_A2_DRILLS,
  ...IT_B1_DRILLS,
  ...IT_B2_DRILLS,
  ...IT_C1_DRILLS,
  ...IT_C2_DRILLS,
};
