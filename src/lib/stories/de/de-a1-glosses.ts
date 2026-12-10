// Synced from cheneygross-afk/lengo:src/lib/stories/de/de-a1-glosses.ts by scripts/sync-content.mjs -- edit it there, not here.
import type { StoryGloss } from "../types";
import { DE_A1_S01_GLOSSES } from "./batches/de-a1-s01";
import { DE_A1_S02_GLOSSES } from "./batches/de-a1-s02";
import { DE_A1_S03_GLOSSES } from "./batches/de-a1-s03";
import { DE_A1_S04_GLOSSES } from "./batches/de-a1-s04";
import { DE_A1_S05_GLOSSES } from "./batches/de-a1-s05";
import { DE_A1_S06_GLOSSES } from "./batches/de-a1-s06";

// Glosses for the DE-A1 stories, keyed by story slug. In this course `es`
// holds the GERMAN dictionary form ("aufstehen", "die Bäckerei"), `en` its
// English meaning, and `forms` the exact lowercase spellings in the story
// text ("stehe", "bäckerei"), without surrounding punctuation.
export const DE_A1_STORY_GLOSSES: Record<string, StoryGloss[]> = {
  ...DE_A1_S01_GLOSSES,
  ...DE_A1_S02_GLOSSES,
  ...DE_A1_S03_GLOSSES,
  ...DE_A1_S04_GLOSSES,
  ...DE_A1_S05_GLOSSES,
  ...DE_A1_S06_GLOSSES,
};
