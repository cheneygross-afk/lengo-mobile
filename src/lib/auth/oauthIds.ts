// OAuth client ids for "Continue with Google" (not secrets). While the web
// id is empty the button stays hidden on both iPhone and Android; once it
// is set, the button appears in the next store build (see
// docs/google-sign-in.md for creating the ids and where they go).
//
// Two ways to set them, either works:
//   - build settings: EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID and
//     EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID in eas.json's "env" for each build
//     profile (next to the Supabase ones), or in .env for a local run;
//   - or the two constants below.
//
// Android needs only the web id here: its own "Android" client id is
// matched by Google from the app's package name and signing key, and is
// never typed into the app. The iOS id's reversed form is also the
// iosUrlScheme of the google-signin plugin (app.config.js reads
// GOOGLE_IOS_CLIENT_ID_IN_CODE below, or the build setting).
const GOOGLE_WEB_CLIENT_ID_IN_CODE = "";
const GOOGLE_IOS_CLIENT_ID_IN_CODE = "";

export const GOOGLE_WEB_CLIENT_ID: string = (process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID || GOOGLE_WEB_CLIENT_ID_IN_CODE).trim();
export const GOOGLE_IOS_CLIENT_ID: string = (process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID || GOOGLE_IOS_CLIENT_ID_IN_CODE).trim();
