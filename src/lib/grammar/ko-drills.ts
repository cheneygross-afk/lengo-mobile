// Synced from cheneygross-afk/lengo:src/lib/grammar/ko-drills.ts by scripts/sync-content.mjs -- edit it there, not here.
import type { DrillSet } from "./drill-types";
import { KO_A1_DRILLS } from "./ko-drills-a1";
import { KO_A2_DRILLS } from "./ko-drills-a2";
import { KO_B1_DRILLS } from "./ko-drills-b1";
import { KO_B2_DRILLS } from "./ko-drills-b2";
import { KO_C1_DRILLS } from "./ko-drills-c1";
import { KO_C2_DRILLS } from "./ko-drills-c2";

// Korean practice drills, one set per grammar guide slug.
export const KO_DRILLS: DrillSet = {
  ...KO_A1_DRILLS,
  ...KO_A2_DRILLS,
  ...KO_B1_DRILLS,
  ...KO_B2_DRILLS,
  ...KO_C1_DRILLS,
  ...KO_C2_DRILLS,
};
