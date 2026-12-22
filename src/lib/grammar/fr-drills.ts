// Synced from cheneygross-afk/lengo:src/lib/grammar/fr-drills.ts by scripts/sync-content.mjs -- edit it there, not here.
import type { DrillSet } from "./drill-types";
import { FR_A1_DRILLS } from "./fr-drills-a1";
import { FR_A2_DRILLS } from "./fr-drills-a2";
import { FR_B1_DRILLS } from "./fr-drills-b1";
import { FR_B2_DRILLS } from "./fr-drills-b2";
import { FR_C1_DRILLS } from "./fr-drills-c1";
import { FR_C2_DRILLS } from "./fr-drills-c2";

// The French grammar guides' practice drills, by guide slug (see ./drill-types.ts).
export const FR_DRILLS: DrillSet = {
  ...FR_A1_DRILLS,
  ...FR_A2_DRILLS,
  ...FR_B1_DRILLS,
  ...FR_B2_DRILLS,
  ...FR_C1_DRILLS,
  ...FR_C2_DRILLS,
};
