// Synced from cheneygross-afk/lengo:src/lib/grammar/zh-drills.ts by scripts/sync-content.mjs -- edit it there, not here.
import type { DrillSet } from "./drill-types";
import { ZH_A1_DRILLS } from "./zh-drills-a1";
import { ZH_A2_DRILLS } from "./zh-drills-a2";
import { ZH_B1_DRILLS } from "./zh-drills-b1";
import { ZH_B2_DRILLS } from "./zh-drills-b2";
import { ZH_C1_DRILLS } from "./zh-drills-c1";
import { ZH_C2_DRILLS } from "./zh-drills-c2";

// Practice drills for every Chinese grammar guide, keyed by guide slug.
export const ZH_DRILLS: DrillSet = {
  ...ZH_A1_DRILLS,
  ...ZH_A2_DRILLS,
  ...ZH_B1_DRILLS,
  ...ZH_B2_DRILLS,
  ...ZH_C1_DRILLS,
  ...ZH_C2_DRILLS,
};
