// Expo's default Metro setup, plus one change: the older Spanish course's
// lesson files (lessons/a1.ts ... c1c2-cosas-coloquiales.ts, about 27 MB of
// lesson text) are swapped for their outline in lessons/old-spanish/, and
// the app fills a lesson in from the website when it is opened (see
// lessons/old-spanish/load.ts). Scripts and type checks still read the real
// files. DEEPEND_FULL_SPANISH=1 builds the app with the whole course inside.
const path = require("path");
const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

const LESSONS_DIR = path.join(__dirname, "src", "lib", "lessons");
const OUTLINE_DIR = path.join(LESSONS_DIR, "old-spanish");
const SWAPPED = new Set(["./a1", "./a2", "./b1", "./b2", "./c1", "./c2", "./c1c2-cosas-coloquiales"]);

const upstream = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (
    process.env.DEEPEND_FULL_SPANISH !== "1" &&
    SWAPPED.has(moduleName) &&
    path.dirname(context.originModulePath) === LESSONS_DIR
  ) {
    return { type: "sourceFile", filePath: path.join(OUTLINE_DIR, `${moduleName.slice(2)}.ts`) };
  }
  return upstream ? upstream(context, moduleName, platform) : context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
