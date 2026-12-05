// The plain names learners see for each course's levels (same as the
// website's src/lib/levelNames.ts). The A1-C2 codes stay in data and
// navigation params, but never show on screen outside exam content
// (user rule, 2026-11-23 and 2026-12-05).

type Course = "es" | "fr" | "de" | "pt" | "it" | "ko" | "ja" | "zh" | "en";

const SPANISH: Record<string, string> = {
  A1: "Beginner",
  A2: "Elementary",
  B1: "Intermediate",
  B2: "Advanced",
  C1: "Mastery",
  C2: "Professional & Academic",
  "C1/C2": "Mastery & Professional",
};

const OTHER: Record<string, string> = {
  A1: "Beginner",
  A2: "Elementary",
  B1: "Intermediate",
  B2: "Upper-intermediate",
  C1: "Advanced",
  C2: "Mastery",
};

/** "B2" -> "Advanced" (Spanish) or "Upper-intermediate" (other courses).
 * Anything unrecognised comes back unchanged. */
export function levelName(code: string | undefined | null, course: Course = "es"): string {
  if (!code) return "";
  const names = course === "es" ? SPANISH : OTHER;
  return names[code.toUpperCase()] ?? names[code] ?? code;
}

/** Replaces codes inside display text with level names; an exam's own
 * level ("DELE B2", "DELF A1", "Goethe-Zertifikat B1") stays. */
export function withLevelNames(text: string, course: Course = "es"): string {
  return text.replace(
    /(\b(?:DELF|DALF|DELE|SIELE|Goethe(?:-Zertifikat)?|CILS|TOPIK)[\s-]+)?\b(?:C1\/C2|[ABC][12])\b/g,
    (code, exam) => (exam ? code : levelName(code, course)),
  );
}
