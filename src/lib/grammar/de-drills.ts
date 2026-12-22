// Synced from cheneygross-afk/lengo:src/lib/grammar/de-drills.ts by scripts/sync-content.mjs -- edit it there, not here.
import type { DrillSet } from "./drill-types";
import { DE_A1_DRILLS } from "./de-drills-a1";
import { DE_A2_DRILLS } from "./de-drills-a2";
import { DE_B1_DRILLS } from "./de-drills-b1";
import { DE_B2_DRILLS } from "./de-drills-b2";
import { DE_C1_DRILLS } from "./de-drills-c1";
import { DE_C2_DRILLS } from "./de-drills-c2";

// Practice drills for every German grammar guide, keyed by guide slug.
export const DE_DRILLS: DrillSet = {
  ...DE_A1_DRILLS,
  ...DE_A2_DRILLS,
  ...DE_B1_DRILLS,
  ...DE_B2_DRILLS,
  ...DE_C1_DRILLS,
  ...DE_C2_DRILLS,
};
