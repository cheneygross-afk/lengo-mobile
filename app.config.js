// One codebase, two apps.
//
// With no APP_VARIANT this is app.json unchanged: "Deep End: Learn
// Spanish" (com.deependspanish.app). With APP_VARIANT=languages (the
// "languages" build profiles in eas.json set it) the same code builds
// "Deep End Languages" (com.deependlanguages.app), the app for every
// course except Spanish. At run time the app tells which one it is from
// its own bundle id (src/lib/appVariant.ts), so the JavaScript is the
// same for both and only this file differs.
//
// The two apps are separate installs with separate update channels
// (eas.json), so an update published for one never reaches the other.

const fs = require("fs");
const path = require("path");

// "Continue with Google" needs the iOS client id's reversed form as a URL
// scheme. The id comes from the build setting EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID
// (eas.json "env") or from src/lib/auth/oauthIds.ts; until one is filled
// in, the Google sign-in plugin is left out (docs/google-sign-in.md).
function withGoogleSignIn(config) {
  const ids = fs.readFileSync(path.join(__dirname, "src/lib/auth/oauthIds.ts"), "utf8");
  const ios = (process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID || ids.match(/GOOGLE_IOS_CLIENT_ID_IN_CODE = "([^"]+)"/)?.[1] || "").trim();
  if (!ios) return config;
  const scheme = `com.googleusercontent.apps.${ios.replace(/\.apps\.googleusercontent\.com$/, "")}`;
  return { ...config, plugins: [...(config.plugins ?? []), ["@react-native-google-signin/google-signin", { iosUrlScheme: scheme }]] };
}

module.exports = ({ config: base }) => {
  const config = withGoogleSignIn(base);
  if (process.env.APP_VARIANT !== "languages") return config;
  return {
    ...config,
    // On the home screen simply "Deep End", like the Spanish app (user, 2026-12-06).
    name: "Deep End",
    // 1.0.0 was the first release; 1.0.1 brought the name "Deep End";
    // 1.1.0 brings the bonus colloquial level (December 2026).
    version: "1.1.0",
    icon: "./assets/languages/icon.png",
    ios: {
      ...config.ios,
      bundleIdentifier: "com.deependlanguages.app",
    },
    android: {
      ...config.android,
      package: "com.deependlanguages.app",
      adaptiveIcon: {
        ...config.android.adaptiveIcon,
        backgroundColor: "#FFF6EC",
        foregroundImage: "./assets/languages/android-icon-foreground.png",
        backgroundImage: "./assets/languages/android-icon-background.png",
      },
    },
  };
};
