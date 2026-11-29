// Runs every step of the new Spanish course, as the website publishes it
// for the app (lengo: scripts/build-app-new-courses.ts), through the
// lesson runner's own preparation (question cap, crawl-walk-run order,
// Latin America filtering), so a course change that the app can't play
// shows up here and not on a learner's phone.
//
//   npx tsx scripts/check-new-course.ts <folder with course.json>   (e.g. ../lengo/public/app-content/v1/new/es)
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { allSteps, firstStepToDo, lessonOfStep, stepAfter, type NewCourse, type NewUnitData } from "../src/lib/lessons/newCourseOutline";
import { capLesson } from "../src/lib/lessons/practiceCap";
import { lessonFlow } from "../src/lib/lessons/lessonFlow";
import { authoredQuestions } from "../src/lib/lessons/drill";
import { exerciseForLatam, teachingForLatam } from "../src/lib/vosotros";

const dir = process.argv[2] ?? "../lengo/public/app-content/v1/new/es";
const course = JSON.parse(readFileSync(join(dir, "course.json"), "utf8")) as NewCourse;
const units = new Map<string, NewUnitData>(course.units.map((u) => [`${u.level}/${u.unit}`, JSON.parse(readFileSync(join(dir, u.file), "utf8"))]));
let problems = 0;
let lessons = 0;
let questions = 0;
const steps = allSteps(course);
for (const st of steps) {
  const data = units.get(st.unit)!;
  const topics = st.kind === "task" ? Object.keys(data.task?.topics ?? {}) : [undefined];
  for (const t of topics) {
    const l = lessonOfStep(data, st, t as never);
    if (!l) {
      problems++;
      console.log(`missing: ${st.key} ${t ?? ""}`);
      continue;
    }
    try {
      for (const lesson of [l, teachingForLatam(l)]) {
        const { core } = capLesson(lesson);
        const flow = lessonFlow(core, st.kind === "lesson" ? { checkEvery: 2 } : {});
        const asked = flow.filter((f) => f.kind === "exercise").length + core.sections.reduce((n, s) => n + (s.checkpoint?.length ?? 0), 0);
        if (!asked && !core.exercises.length) throw new Error("no questions");
        authoredQuestions(lesson).forEach((e) => exerciseForLatam(e));
        questions += asked;
      }
      lessons++;
    } catch (e) {
      problems++;
      console.log(`fails: ${st.key} ${t ?? ""}: ${(e as Error).message}`);
    }
  }
}
// The order the course is walked in.
if (stepAfter(course, steps[0].key)?.key !== steps[1].key) problems++;
const first = firstStepToDo(course, () => false);
if (first?.key !== steps[0].key) problems++;
console.log(`check-new-course: ${course.units.length} units, ${steps.length} steps, ${lessons} lessons played (${questions} questions), ${problems} problems`);
process.exit(problems ? 1 : 0);
