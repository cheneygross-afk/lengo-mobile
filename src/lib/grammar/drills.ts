// Synced from cheneygross-afk/lengo:src/lib/grammar/drills.ts by scripts/sync-content.mjs -- edit it there, not here.
import type { DrillSet } from "./drill-types";
import { A1_DRILLS } from "./drills-a1";
import { A2_DRILLS } from "./drills-a2";
import { B1_DRILLS } from "./drills-b1";
import { B2_DRILLS } from "./drills-b2";
import { C1_DRILLS } from "./drills-c1";
import { C2_DRILLS } from "./drills-c2";

// The Spanish grammar guides' practice drills, by guide slug (see
// ./drill-types.ts). One file per level, like the guides.
export const SPANISH_DRILLS: DrillSet = {
  ...A1_DRILLS,
  ...A2_DRILLS,
  ...B1_DRILLS,
  ...B2_DRILLS,
  ...C1_DRILLS,
  ...C2_DRILLS,
};
