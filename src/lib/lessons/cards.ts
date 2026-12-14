// Synced from cheneygross-afk/lengo:src/lib/lessons/cards.ts by scripts/sync-content.mjs -- edit it there, not here.
// Shared by the Chinese and Japanese course frames (zh/finish.ts, ja/finish.ts).
// A teaching card holds at most 300 characters as read (furigana not
// counted). A longer card is cut at sentence ends into cards that fit.
const CARD_MAX = 300;
const shown = (t: string) => t.replace(/\{([^|}]+)\|[^}]+\}/g, "$1").length;
const NO_END = /(?:\b(?:Mr|Ms|Mrs|Dr|St|Mt|vs|etc|e\.g|i\.e|a\.m|p\.m|approx|No)\.)$/;
export function splitCard(card: string): string[] {
  if (shown(card) <= CARD_MAX) return [card];
  const parts = card.split(/(?<=[.!?。！？]["”)」]?)\s+/);
  const sentences: string[] = [];
  for (const p of parts) {
    const last = sentences[sentences.length - 1];
    // Keep an abbreviation with what follows, a quoted or bracketed translation with its sentence,
    // and a part that starts in lower case (the sentence went on after Japanese 。).
    if (last !== undefined && (NO_END.test(last) || /^["“(（a-z]/.test(p))) sentences[sentences.length - 1] = `${last} ${p}`;
    else sentences.push(p);
  }
  if (sentences.length < 2) return [card];
  // Even chunks: as few cards as fit, each as close to the same size as the sentences allow.
  const total = shown(card);
  const n = Math.ceil(total / CARD_MAX);
  const out: string[] = [];
  let cur = "";
  for (const sen of sentences) {
    const next = cur ? `${cur} ${sen}` : sen;
    if (cur && (shown(next) > CARD_MAX || (shown(cur) >= total / n && out.length < n - 1))) { out.push(cur); cur = sen; }
    else cur = next;
  }
  if (cur) out.push(cur);
  return out;
}
