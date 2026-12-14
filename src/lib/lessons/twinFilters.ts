// Synced from cheneygross-afk/lengo:src/lib/lessons/twinFilters.ts by scripts/sync-content.mjs -- edit it there, not here.
// Filters for the "What does it mean?" listening items the Chinese and
// Japanese frames make (zh/finish.ts, ja/finish.ts): English twins that
// would not be real English, or could not be told apart by ear.
const norm = (t: string) => t.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, "").replace(/\s+/g, " ").trim();
// He and she are both tā: a twin that only swaps them can't be heard.
export const GENDER = (t: string) => norm(t).replace(/\b(he|she|him|her|his|hers)\b/g, "x");
// "None of us aren't": a second negative isn't English.
export const DOUBLE_NEG = /\b(none|nobody|no one|nothing|never|neither|nor)\b[^.?!]*\b(not|n't)\b|n't\b[^.?!]*\b(none|nobody|no one|nothing|never)\b|\b(none|nobody|nothing|never)\b[^.?!]*n't/i;
// Pair swaps that break the English: "There were" to "Here were", "so that" to
// "so this", "packed with" to "packed without".
export function BAD_SWAP(en: string, t: string): boolean {
  const be = (x: string) => norm(x.replace(/\b(is|are|was|were|am)\b|'s\b|'re\b|'m\b/gi, " BE "));
  if (be(en) === be(t)) return true;
  if (/\bfar from (the )?(future|term|past|by|here|there|now|end)\b/i.test(t) || /\bthe far from\b/i.test(t)) return true;
  if (/\b(not|n't)\b|n't\b/.test(en) && !/\b(not|n't)\b|n't\b/.test(t) && /\b(any|anything|anyone|anybody|ever|yet|at all|either|much|too much)\b/i.test(t)) return true;
  if (/\b(didn't|doesn't|don't)\b/.test(en) && /\b(did|does|do) [a-z]+/.test(t) && !/\b(did|does|do) [a-z]+/.test(en)) return true;
  if (/\b(isn't|aren't) ([a-z]+ed|[a-z]+en|put|got|had|been|done|gone|made|lost|seen|come|become|left|bought|taught|caught|brought|thought|felt|kept|met|paid|sent|spent|told|won|heard)\b/.test(t)) return true;
  if (/\b(January|February|March|April|May|June|July|August|September|October|November|December) the last\b/.test(t)) return true;
  const has = (x: string, re: RegExp) => re.test(x);
  const neg = (x: string) => /\b(not|n't)\b|n't\b/.test(x);
  // A not added or taken away only in a plain statement about someone.
  if (neg(en) !== neg(t)) {
    if (!/^(I|I'm|You|You're|He|He's|She|She's|It|It's|We|We're|They|They're|My|Your|His|Her|Our|Their|The|This|That|There|[A-Z][a-z]+ [A-Z][a-z]+|[A-Z][a-z]+)\b/.test(en)) return true;
    if (/\b(whether|only|if|unless|before|after|make sure|until|even|however|whatever|whoever|although|though|because|so that|as long as)\b/i.test(en)) return true;
    if (/^(Please|Don't|Let's|Smoking|No |Do |Be )/.test(en) || en.split(/\s+/).length > 14) return true;
  }
  if (/\bhow new\b|\beasy work\b|\btalking small\b|\bless and more\b|\bmore and less\b|\bless and less\b(?!.*less and less)|yesterday\?|\bthe last time\b.*\bfirst\b/i.test(t) && !/\bhow new\b|\beasy work\b|less and less/i.test(en)) return true;
  if (/\b(my|your) own\b/i.test(t) && !/\b(my|your) own\b/i.test(en.replace(/\b(my|your)\b/gi, (m) => m))) return true;
  if (/\byou\b[^.?!]*\bmy own\b|\bI\b[^.?!]*\byour own\b/i.test(t)) return true;
  if (has(en, /\bthere\b/i) && has(t, /\bhere\b/i) && !has(en, /\bhere\b/i)) return true;
  if (has(en, /\bthat\b/i) !== has(t, /\bthat\b/i) || has(en, /\bthis\b/i) !== has(t, /\bthis\b/i)) return true;
  if (has(t, /\bwithout\b/i) && !has(en, /\bwithout\b/i) && !has(t, /\bwithout (me|you|him|her|us|them|my|your|his|our|their|friends|family)\b/i)) return true;
  if (has(en, /\bwithout\b/i) && !has(t, /\bwithout\b/i)) return true;
  return false;
}
