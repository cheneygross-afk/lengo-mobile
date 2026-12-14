// Expo's default Metro setup, unchanged. (Until 2026-12-13 this swapped the
// older Spanish course's lesson files for an outline; that course is gone
// from the app, and the Spanish course is downloaded unit by unit instead,
// see src/lib/lessons/newCourse.ts.)
const { getDefaultConfig } = require("expo/metro-config");

module.exports = getDefaultConfig(__dirname);
