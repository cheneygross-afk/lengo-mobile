#!/usr/bin/env node
// Checks that the app's own code hangs together without installing anything:
// every import of an app file resolves, every name imported from an app file
// is really exported there, every package imported is in package.json, and no
// name is used that isn't declared. For when node_modules isn't there (so
// `tsc --noEmit -p tsconfig.app.json` can't run), e.g. after deleting files.
//
//   node scripts/check-imports.mjs            (needs a `typescript` somewhere:
//                                              node_modules, or TS_LIB=/path/to/typescript)
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
let ts;
for (const p of [process.env.TS_LIB, path.join(ROOT, "node_modules/typescript"), "typescript", "/opt/node-tools/node_modules/typescript"].filter(Boolean)) {
  try {
    ts = require(p);
    break;
  } catch {}
}
if (!ts) {
  console.error("No typescript found (set TS_LIB=/path/to/typescript).");
  process.exit(2);
}

const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
const deps = new Set([...Object.keys(pkg.dependencies ?? {}), ...Object.keys(pkg.devDependencies ?? {})]);
const NODE_OK = /^(node:|fs$|path$|crypto$|child_process$|url$|os$)/;

function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    if (name === "node_modules" || name.startsWith(".")) continue;
    const abs = path.join(dir, name);
    const st = fs.statSync(abs);
    if (st.isDirectory()) walk(abs, out);
    else if (/\.(ts|tsx)$/.test(name) && !name.endsWith(".d.ts")) out.push(abs);
  }
  return out;
}
const files = [...walk(path.join(ROOT, "src")), ...walk(path.join(ROOT, "scripts")), path.join(ROOT, "App.tsx"), path.join(ROOT, "index.ts")].filter((f) => fs.existsSync(f));

const options = {
  noEmit: true,
  allowJs: false,
  jsx: ts.JsxEmit.ReactNative,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  target: ts.ScriptTarget.ESNext,
  resolveJsonModule: true,
  esModuleInterop: true,
  skipLibCheck: true,
  strict: false,
  noImplicitAny: false,
  baseUrl: ROOT,
  paths: { "@/*": ["./src/*"] },
  types: [],
};
const program = ts.createProgram(files, options);
// DEEP=1 also lists type errors (noisy without node_modules; read, don't gate on them).
// 2305 no exported member, 2724 no exported member (did you mean), 2614 not a
// named export, 2459 declared but not exported, 2304/2552 unknown name,
// 2307 module not found, 2306 not a module, 1192 no default export,
// 2613 no default export (did you mean).
const CODES = new Set([2305, 2724, 2614, 2459, 2304, 2552, 2307, 2306, 1192, 2613, 2792, ...(process.env.DEEP ? [2339, 2551, 2554, 2555, 2353, 2741, 2739, 2345, 2322, 2367] : [])]);
// Globals that come from packages we can't load here.
const KNOWN_GLOBALS = /Cannot find name '(require|process|__DEV__|console|setTimeout|clearTimeout|setInterval|clearInterval|fetch|global|globalThis|ErrorUtils|HermesInternal|Buffer|module|AbortController|AbortSignal|URL|URLSearchParams|FormData|Response|Request|Headers|Blob|TextEncoder|TextDecoder|queueMicrotask|requestAnimationFrame|cancelAnimationFrame|JSX|React|NodeJS|RequestInit|performance|alert|atob|btoa|navigator|XMLHttpRequest|WebSocket|File|FileReader|structuredClone|crypto|Intl)'/;
const problems = [];
for (const d of ts.getPreEmitDiagnostics(program)) {
  if (!CODES.has(d.code) || !d.file) continue;
  const msg = ts.flattenDiagnosticMessageText(d.messageText, " ");
  if (d.code === 2307 || d.code === 2792) {
    const m = /module '([^']+)'/.exec(msg);
    const spec = m?.[1] ?? "";
    if (!(spec.startsWith(".") || spec.startsWith("@/"))) {
      const name = spec.startsWith("@") ? spec.split("/").slice(0, 2).join("/") : spec.split("/")[0];
      if (deps.has(name) || NODE_OK.test(spec) || name === "react-native" || name === "expo-modules-core") continue;
    } else if (/\.(png|jpg|jpeg|gif|svg|mp3|wav|m4a|ttf|otf)$/.test(spec)) {
      const base = spec.startsWith("@/") ? path.join(ROOT, "src", spec.slice(2)) : path.resolve(path.dirname(d.file.fileName), spec);
      if (fs.existsSync(base)) continue;
    }
  }
  if ((d.code === 2304 || d.code === 2552) && KNOWN_GLOBALS.test(msg)) continue;
  const { line } = d.file.getLineAndCharacterOfPosition(d.start ?? 0);
  problems.push(`${path.relative(ROOT, d.file.fileName)}:${line + 1}  TS${d.code}  ${msg}`);
}
// require("...") of app files and assets (not seen by the checks above).
for (const f of files) {
  const text = fs.readFileSync(f, "utf8");
  for (const m of text.matchAll(/require\(\s*["']([^"']+)["']\s*\)/g)) {
    const spec = m[1];
    if (!(spec.startsWith(".") || spec.startsWith("@/"))) continue;
    const base = spec.startsWith("@/") ? path.join(ROOT, "src", spec.slice(2)) : path.resolve(path.dirname(f), spec);
    if (![base, `${base}.ts`, `${base}.tsx`, `${base}.json`, `${base}.js`, path.join(base, "index.ts")].some((p) => fs.existsSync(p) && fs.statSync(p).isFile()))
      problems.push(`${path.relative(ROOT, f)}  require("${spec}") doesn't resolve`);
  }
}
if (problems.length) {
  console.error(`${problems.length} problem(s):`);
  for (const p of problems) console.error("  " + p);
  process.exit(1);
}
console.log(`OK: ${files.length} files; every app import resolves and every imported name exists.`);
