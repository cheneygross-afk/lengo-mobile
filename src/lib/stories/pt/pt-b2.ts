// Synced from cheneygross-afk/lengo:src/lib/stories/pt/pt-b2.ts by scripts/sync-content.mjs -- edit it there, not here.
import type { Story, StoryGloss } from "../types";
import { PT_B2_S01_STORIES, PT_B2_S01_GLOSSES } from "./batches/pt-b2-s01";
import { PT_B2_S02_STORIES, PT_B2_S02_GLOSSES } from "./batches/pt-b2-s02";
import { PT_B2_S03_STORIES, PT_B2_S03_GLOSSES } from "./batches/pt-b2-s03";
import { PT_B2_S04_STORIES, PT_B2_S04_GLOSSES } from "./batches/pt-b2-s04";
import { PT_B2_S05_STORIES, PT_B2_S05_GLOSSES } from "./batches/pt-b2-s05";
import { PT_B2_S06_STORIES, PT_B2_S06_GLOSSES } from "./batches/pt-b2-s06";
import { PT_B2_S07_STORIES, PT_B2_S07_GLOSSES } from "./batches/pt-b2-s07";
import { PT_B2_S08_STORIES, PT_B2_S08_GLOSSES } from "./batches/pt-b2-s08";
import { PT_B2_S09_STORIES, PT_B2_S09_GLOSSES } from "./batches/pt-b2-s09";
import { PT_B2_S10_STORIES, PT_B2_S10_GLOSSES } from "./batches/pt-b2-s10";
import { PT_B2_S11_STORIES, PT_B2_S11_GLOSSES } from "./batches/pt-b2-s11";
import { PT_B2_S12_STORIES, PT_B2_S12_GLOSSES } from "./batches/pt-b2-s12";

// Brazilian Portuguese course: PT-B2 stories (conventions in ./pt-a1.ts).
export const PT_B2_STORIES: Story[] = [
  ...PT_B2_S01_STORIES,
  ...PT_B2_S02_STORIES,
  ...PT_B2_S03_STORIES,
  ...PT_B2_S04_STORIES,
  ...PT_B2_S05_STORIES,
  ...PT_B2_S06_STORIES,
  ...PT_B2_S07_STORIES,
  ...PT_B2_S08_STORIES,
  ...PT_B2_S09_STORIES,
  ...PT_B2_S10_STORIES,
  ...PT_B2_S11_STORIES,
  ...PT_B2_S12_STORIES,
];

export const PT_B2_STORY_GLOSSES: Record<string, StoryGloss[]> = {
  ...PT_B2_S01_GLOSSES,
  ...PT_B2_S02_GLOSSES,
  ...PT_B2_S03_GLOSSES,
  ...PT_B2_S04_GLOSSES,
  ...PT_B2_S05_GLOSSES,
  ...PT_B2_S06_GLOSSES,
  ...PT_B2_S07_GLOSSES,
  ...PT_B2_S08_GLOSSES,
  ...PT_B2_S09_GLOSSES,
  ...PT_B2_S10_GLOSSES,
  ...PT_B2_S11_GLOSSES,
  ...PT_B2_S12_GLOSSES,
};
