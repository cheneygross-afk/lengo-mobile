#!/usr/bin/env node
// Copies lesson, story, reading, grammar-guide, placement-test, conjugation, glossary, deck, exam, Korean-stories and French-, German-, Portuguese- and Korean-tools content
// (and the Italian course's stories and tools, once the website has them) from the website repo
// (cheneygross-afk/lengo) into this app, so the two can't drift apart.
// The website is the single source of truth for course content: edit a
// lesson there, then run this script (or let the website's "Sync content
// to mobile" workflow run it and open a PR here).
//
//   node scripts/sync-content.mjs [--from ../lengo]   copy content in
//   node scripts/sync-content.mjs --verify            check nothing was hand-edited
//   --adopt   replace same-named app files that predate syncing (first run only)
//   --only <dir>   sync just the files under <dir> (e.g. src/lib/stories) and
//                  leave every other synced file as it is
//
// Every synced file gets a header line pointing back at its source, and
// src/content-sync.json records the source commit plus a hash of each
// synced file. --verify only needs this repo, so CI here can run it
// without access to the (private) website repo.
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MANIFEST = path.join(ROOT, "src/content-sync.json");
const SOURCE_REPO = "cheneygross-afk/lengo";

// Directories mirrored from the website, and the website files in them
// that stay web-only (they depend on web code or aren't used by the app).
const DIRS = {
  "src/lib/lessons": [
    "ja-alphabet-decks.ts", // platform-specific flashcard seeding; the app has its own port
    "migrateC1C2Progress.ts",
    "readingPracticeRanges.ts",
    "courseProgress.ts", // feeds the website's course home page (imports a web component)
    // The app's own copies since the older Spanish course was removed here
    // (2026-12-13): the website's also build that course's units and reviews.
    "units.ts",
    "unit-reviews.ts",
    "courseTiles.ts", // the website's course home tiles (reads the new Spanish course's web-only files)
    // The website's English and Korean course lists and level loaders: they
    // import its colloquial modules (src/lib/lessons/colloquial, ~1MB, not
    // synced). The app downloads those courses' levels and bonus modules
    // instead (remoteCourses.ts, remoteLevels.ts) and imports none of these.
    "en-course.ts",
    "ko-course.ts",
    "en-level-load.ts",
    "ja-level-load.ts",
    "ko-colloquial.ts",
  ],
  // The frame the English, Japanese and Korean lessons are served in (goals,
  // heard and said questions, warm-ups, the audit fixes): en-units.ts,
  // ja-alphabets.ts, ko-hangul.ts and ko-units.ts import these.
  "src/lib/lessons/en": [],
  "src/lib/lessons/en/fixes": [],
  "src/lib/lessons/ja": [],
  "src/lib/lessons/ja/fixes": [],
  "src/lib/lessons/ko": [],
  "src/lib/lessons/ko/fixes": [],
  // The Chinese (Mandarin) course and the curriculum engine it runs on
  // (src/lib/lessons/zh, src/lib/curriculum) are no longer synced: the
  // website's rebuilt HSK 3.0 course is web-only for now (like the rebuilt
  // Japanese course). The app keeps its own copies of the earlier Chinese
  // beta, edited here.
  // The new Spanish course isn't synced: the app downloads it as the
  // website builds it, every lesson with its warm-up, unit checks, Read and
  // write and "Just for you" (lessons/newCourse.ts; the website's
  // scripts/build-app-new-courses.ts), so it's always the website's.
  "src/lib/stories": [],
  "src/lib/readings": [],
  "src/lib/grammar": [],
  // Conjugation engine and verb list, and the course glossary (pure code
  // and generated data, no web imports).
  "src/lib/conjugation": [],
  "src/lib/glossary": [],
  // Premade frequency flashcard decks (data plus pure helpers).
  "src/lib/decks": [],
  // DELE practice exams (data plus the pure marking helpers).
  "src/lib/exams": [],
  // The French course's stories (with their translations and glosses),
  // DELF/DALF practice exams, conjugation engine, and the vocabulary
  // tables its glossary reads (the website's build writes them from the
  // lessons; synced as-is, see JSON_DIRS).
  "src/lib/stories/fr": [],
  "src/lib/stories/fr/batches": [],
  "src/lib/exams/fr": [],
  "src/lib/fr-conjugation": [],
  "src/lib/fr-tools": [
    "lessons.ts", // static import of the full lesson list for the website's server pages
  ],
  "src/lib/fr-tools/data": [],
  // The German course's counterparts: stories, Goethe-Zertifikat practice
  // exams, conjugation engine and glossary vocabulary tables.
  "src/lib/stories/de": [],
  "src/lib/stories/de/batches": [],
  "src/lib/exams/de": [],
  "src/lib/de-conjugation": [],
  "src/lib/de-tools": [
    "lessons.ts", // static import of the full lesson list for the website's server pages
  ],
  "src/lib/de-tools/data": [],
  // The Brazilian Portuguese course's counterparts: stories, Celpe-Bras practice exams,
  // conjugation engine and the study tools' vocabulary and writing tables.
  "src/lib/stories/pt": [],
  "src/lib/stories/pt/batches": [],
  "src/lib/exams/pt": [],
  "src/lib/pt-conjugation": [],
  "src/lib/pt-tools": [
    "lessons.ts", // static import of the full lesson list for the website's server pages
  ],
  "src/lib/pt-tools/data": [],
  // The Korean course's stories (with their glosses).
  "src/lib/stories/ko": [],
  "src/lib/stories/ko/batches": [],
  // The Korean course's study tools: TOPIK practice
  // tests, the conjugation engine and word list, the vocabulary, lesson and
  // writing tables the tools read (the website's build writes them from the
  // lessons; synced as-is, see JSON_DIRS), and the optional Word Roots
  // (the only place the course shows Hanja).
  "src/lib/exams/ko": [],
  "src/lib/ko-conjugation": [],
  "src/lib/ko-tools": [
    "lessons.ts", // static import of the full lesson list for the website's server pages
  ],
  "src/lib/ko-tools/data": [],
  "src/lib/ko-roots": [],
  // The Italian course's counterparts of the Portuguese course's: stories, CILS practice
  // tests, the conjugation engine and the study tools' tables (its lessons,
  // it-*.ts, and grammar guides sync with src/lib/lessons and
  // src/lib/grammar above). The website has all but the CILS tests now;
  // they stay OPTIONAL_DIRS, skipped while missing there, so a website
  // checkout from before them still syncs.
  "src/lib/stories/it": [],
  "src/lib/stories/it/batches": [],
  "src/lib/exams/it": [],
  "src/lib/it-conjugation": [],
  "src/lib/it-tools": [
    "lessons.ts", // static import of the full lesson list for the website's server pages
  ],
  "src/lib/it-tools/data": [],
};

// Directories above that the website may not have yet: skipped (not an
// error) while they're missing there.
const OPTIONAL_DIRS = new Set([
  "src/lib/stories/it",
  "src/lib/stories/it/batches",
  "src/lib/exams/it",
  "src/lib/it-conjugation",
  "src/lib/it-tools",
  "src/lib/it-tools/data",
]);

// Directories whose .json files sync too. JSON can't carry the "Synced
// from" header, so these are only hash-checked (src/content-sync.json).
const JSON_DIRS = new Set(["src/lib/fr-tools/data", "src/lib/de-tools/data", "src/lib/pt-tools/data", "src/lib/ko-tools/data", "src/lib/it-tools/data"]);

// The website's rebuilt Japanese course (furigana markup, A1-C2 units,
// stories, guides, videos) is web-only for now: it's ~34MB and imports
// website helpers (src/lib/japanese.ts). The app keeps its own copies of
// the earlier Japanese beta levels (src/lib/lessons/ja-a1.ts ... ja-c2.ts,
// no longer synced). ja-alphabets.ts still syncs.
const WEB_ONLY_JA = /^(ja-(a1|a2|b1|b2|c1|c2)([-.].*)?\.ts|ja-course\.ts|ja-units\.ts|ja-unit-reviews\.ts|jaVideos\.ts)$/;
const JA_WEB_DIRS = new Set(["src/lib/stories", "src/lib/grammar"]);

// The older Spanish course (its A1-C2 lesson files, Cosas Coloquiales, extra
// drills, level tests, skills lessons, unit reviews and writing tasks, and
// the code that sequenced them) was removed from the app on 2026-12-13 and
// is never synced, even while the website still has the files. The app's
// Spanish course is the one it downloads (lessons/newCourse.ts).
const OLD_SPANISH =
  /^((a1|a2|b1|b2|c1|c2)([-.].*)?\.ts|c1c2-cosas-coloquiales\.ts|cosas-coloquiales-reinforcement\.ts|extra-drills([-.].*)?\.ts|fill-blank-.*\.ts|level-tests?([-.].*)?\.ts|skills(-(a1|a2|b1|b2|c1|c2|dictation|samples))?\.ts|survival-.*\.ts|unit-review-.*\.ts|unit-writing-.*\.ts|writing-tasks-.*\.ts|(authoring|practice|sequencing|sounds-of-spanish|translate-blanks|unit-defs|unit-fixes|weave)\.ts)$/;

const webOnly = (dir, name) =>
  (dir === "src/lib/lessons" && (WEB_ONLY_JA.test(name) || OLD_SPANISH.test(name))) || (JA_WEB_DIRS.has(dir) && name.startsWith("ja-"));

// Single website files mirrored to the same path here (pure data that
// doesn't live in one of the directories above).
// interests.ts: what a learner is into (the redesigned course picks videos and readings by it).
// lessons/zh/patch.ts: the small lesson-patching helpers the frames above share (the rest of lessons/zh is the app's own).
const FILES = ["src/lib/lessons/zh/patch.ts", "src/lib/interests.ts", "src/lib/placementTest.ts", "src/lib/fr-placementTest.ts", "src/lib/de-placementTest.ts", "src/lib/pt-placementTest.ts", "src/lib/ko-placementTest.ts", "src/lib/it-placementTest.ts"];
// Files above that the website may not have yet (the Italian course's placement test).
const OPTIONAL_FILES = new Set(["src/lib/it-placementTest.ts"]);

const header = (rel) =>
  `// Synced from ${SOURCE_REPO}:${rel} by scripts/sync-content.mjs -- edit it there, not here.\n`;
const HEADER_PREFIX = `// Synced from ${SOURCE_REPO}:`;
const sha256 = (buf) => createHash("sha256").update(buf).digest("hex");

function readManifest() {
  if (!fs.existsSync(MANIFEST)) return { source: SOURCE_REPO, commit: null, files: {} };
  return JSON.parse(fs.readFileSync(MANIFEST, "utf8"));
}

function verify() {
  const manifest = readManifest();
  const problems = [];
  for (const [rel, hash] of Object.entries(manifest.files)) {
    const abs = path.join(ROOT, rel);
    if (!fs.existsSync(abs)) problems.push(`${rel} is missing`);
    else if (sha256(fs.readFileSync(abs)) !== hash) problems.push(`${rel} was edited by hand`);
  }
  for (const dir of Object.keys(DIRS)) {
    if (!fs.existsSync(path.join(ROOT, dir))) continue;
    for (const name of fs.readdirSync(path.join(ROOT, dir))) {
      const rel = `${dir}/${name}`;
      if (!fs.statSync(path.join(ROOT, rel)).isFile()) continue; // e.g. lessons/zh, checked on its own
      const text = fs.readFileSync(path.join(ROOT, rel), "utf8");
      if (text.startsWith(HEADER_PREFIX) && !(rel in manifest.files)) problems.push(`${rel} is not in src/content-sync.json`);
    }
  }
  if (problems.length) {
    console.error("Synced content doesn't match src/content-sync.json:");
    for (const p of problems) console.error(`  - ${p}`);
    console.error(`\nLesson content is edited in ${SOURCE_REPO}, then synced here with`);
    console.error("`npm run sync-content -- --from <path to lengo checkout>`.");
    process.exit(1);
  }
  console.log(`OK: ${Object.keys(manifest.files).length} synced files match ${SOURCE_REPO}@${manifest.commit?.slice(0, 7)}.`);
}

// Synced files may only import other content files, never web app code.
function checkImports(rel, text, willExist) {
  const bad = [];
  for (const m of text.matchAll(/^\s*(?:import|export)[^;]*?from\s+["']([^"']+)["']/gm)) {
    const spec = m[1];
    let target;
    if (spec.startsWith("./") || spec.startsWith("../")) target = path.posix.join(path.posix.dirname(rel), spec);
    else if (spec.startsWith("@/")) target = `src/${spec.slice(2)}`;
    else continue; // package imports
    if (!willExist(`${target}.ts`) && !willExist(`${target}/index.ts`)) bad.push(spec);
  }
  return bad;
}

function sync(from, adopt, only) {
  const src = path.resolve(from);
  if (!fs.existsSync(path.join(src, "src/lib/lessons"))) {
    console.error(`${src} doesn't look like a ${SOURCE_REPO} checkout (no src/lib/lessons).`);
    process.exit(1);
  }
  let commit = null;
  try {
    commit = execFileSync("git", ["-C", src, "rev-parse", "HEAD"], { encoding: "utf8" }).trim();
  } catch {}

  const old = readManifest();
  const next = {};
  const writes = new Map();
  for (const [dir, excluded] of Object.entries(DIRS)) {
    if (OPTIONAL_DIRS.has(dir) && !fs.existsSync(path.join(src, dir))) continue;
    for (const name of fs.readdirSync(path.join(src, dir)).sort()) {
      const json = JSON_DIRS.has(dir) && name.endsWith(".json");
      if (!(name.endsWith(".ts") || json) || excluded.includes(name) || webOnly(dir, name)) continue;
      const rel = `${dir}/${name}`;
      const dest = path.join(ROOT, rel);
      if (!adopt && fs.existsSync(dest) && !(rel in old.files) && (json || !fs.readFileSync(dest, "utf8").startsWith(HEADER_PREFIX))) {
        console.error(`Refusing to overwrite ${rel}: it exists here but isn't a synced file.`);
        console.error(`Rename the app's file, add ${name} to the excluded list in scripts/sync-content.mjs,`);
        console.error("or pass --adopt to replace it with the website's copy.");
        process.exit(1);
      }
      writes.set(rel, (json ? "" : header(rel)) + fs.readFileSync(path.join(src, rel), "utf8"));
    }
  }
  for (const rel of FILES) {
    if (OPTIONAL_FILES.has(rel) && !fs.existsSync(path.join(src, rel))) continue;
    const dest = path.join(ROOT, rel);
    if (!adopt && fs.existsSync(dest) && !(rel in old.files) && !fs.readFileSync(dest, "utf8").startsWith(HEADER_PREFIX)) {
      console.error(`Refusing to overwrite ${rel}: it exists here but isn't a synced file.`);
      process.exit(1);
    }
    writes.set(rel, header(rel) + fs.readFileSync(path.join(src, rel), "utf8"));
  }

  // --only: everything outside that folder stays exactly as it is here.
  const kept = (rel) => only && !rel.startsWith(`${only}/`);
  for (const rel of [...writes.keys()]) if (kept(rel)) writes.delete(rel);
  for (const [rel, hash] of Object.entries(old.files)) if (kept(rel)) next[rel] = hash;

  const willExist = (rel) =>
    writes.has(rel) || (fs.existsSync(path.join(ROOT, rel)) && (kept(rel) || !(rel in old.files)));

  const badImports = [];
  for (const [rel, text] of writes) {
    for (const spec of checkImports(rel, text, willExist)) badImports.push(`${rel} imports "${spec}"`);
  }
  if (badImports.length) {
    console.error("These synced files import something the app doesn't have:");
    for (const b of badImports) console.error(`  - ${b}`);
    console.error("Exclude the file in scripts/sync-content.mjs, or port what it imports.");
    process.exit(1);
  }

  let changed = 0;
  for (const [rel, text] of writes) {
    const dest = path.join(ROOT, rel);
    if (!fs.existsSync(dest) || fs.readFileSync(dest, "utf8") !== text) {
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.writeFileSync(dest, text);
      changed++;
      console.log(`updated ${rel}`);
    }
    next[rel] = sha256(Buffer.from(text));
  }
  for (const rel of Object.keys(old.files)) {
    if (!kept(rel) && !writes.has(rel) && fs.existsSync(path.join(ROOT, rel))) {
      fs.rmSync(path.join(ROOT, rel));
      changed++;
      console.log(`removed ${rel} (gone from ${SOURCE_REPO})`);
    }
  }

  // Keep the recorded commit when nothing changed, so an unrelated website
  // change doesn't produce a sync PR that only bumps this hash.
  const manifest = { source: SOURCE_REPO, commit: changed ? commit : old.commit ?? commit, files: next };
  fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
  console.log(`${changed} file(s) changed; ${writes.size} synced from ${SOURCE_REPO}@${commit?.slice(0, 7) ?? "unknown"}.`);
}

const args = process.argv.slice(2);
if (args.includes("--verify")) verify();
else {
  const i = args.indexOf("--from");
  const o = args.indexOf("--only");
  sync(i >= 0 ? args[i + 1] : path.join(ROOT, "../lengo"), args.includes("--adopt"), o >= 0 ? args[o + 1].replace(/\/+$/, "") : null);
}
