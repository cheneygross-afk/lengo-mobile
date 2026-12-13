#!/usr/bin/env node
// Refreshes the copy of the Spanish course the app carries for its very
// first launch (src/lib/lessons/new-course-bundled): the course outline
// and Beginner Unit 1, so Lessons, Continue and the try-out lesson open
// before anything has been downloaded, even offline. Everything else, and
// every later change, still comes from the website (lessons/newCourse.ts).
//
// Run it before a store build so a new install starts from the current
// course:
//
//   node scripts/bundle-new-course.mjs                 from the live website
//   node scripts/bundle-new-course.mjs --from ../lengo from a website checkout,
//       after `npx tsx scripts/build-app-new-courses.ts` there
//
// The two files are exactly what the website serves at
// /app-content/v1/new/es/course.json and /a1-1.json.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "src/lib/lessons/new-course-bundled");
const ORIGIN = "https://deependspanish.com/app-content/v1/new/es";
const FILES = ["course.json", "a1-1.json"];

const fromAt = process.argv.indexOf("--from");
const from = fromAt > -1 ? path.resolve(process.argv[fromAt + 1], "public/app-content/v1/new/es") : null;

async function read(file) {
  if (from) return fs.readFileSync(path.join(from, file), "utf8");
  const res = await fetch(`${ORIGIN}/${file}`, { headers: { "Cache-Control": "no-cache" } });
  if (!res.ok) throw new Error(`${file}: HTTP ${res.status}`);
  return res.text();
}

const [courseText, unitText] = await Promise.all(FILES.map(read));
const course = JSON.parse(courseText);
const unit = JSON.parse(unitText);
const first = course.units?.[0];
if (course.course !== "es" || !Array.isArray(course.levels) || first?.file !== "a1-1.json") throw new Error("course.json isn't the Spanish course outline");
if (!unit.parts || !unit.corner || !unit.parts[first.lessons[0].slug]) throw new Error("a1-1.json isn't Beginner Unit 1");

fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, "course.json"), courseText);
fs.writeFileSync(path.join(OUT, "a1-1.json"), unitText);
console.log(`Bundled the Spanish course outline (${course.units.length} units) and Beginner Unit 1 (${Object.keys(unit.parts).length} lesson parts) from ${from ?? ORIGIN}.`);
