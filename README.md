# Deep End (the apps)

One React Native / Expo codebase that builds two apps for iPhone, iPad and Android:

| App | Id | Courses | Website |
| --- | --- | --- | --- |
| Deep End: Learn Spanish | `com.deependspanish.app` | Spanish | deependspanish.com |
| Deep End Languages | `com.deependlanguages.app` | Japanese, French, German, Portuguese, Italian, Korean | deependlanguages.com |

Which app is running comes from the installed app's own id (`src/lib/appVariant.ts`),
so the JavaScript is the same for both; only `app.config.js` differs at build time
(`APP_VARIANT=languages`). Both share the website's backend (the `lengo` repo):
the same Supabase project for accounts and progress, and the website's API for
everything that needs a server.

## What the Spanish app does

- **The course.** The new Spanish course, six levels of seven units, is downloaded
  from the website as it is built (`src/lib/lessons/newCourse.ts`,
  `src/screens/NewCourseScreen.tsx`), so a course change reaches the app without an
  app update. Units are kept on the phone once opened; "Download for offline" on a
  unit also saves its audio (`src/lib/lessons/offlineUnits.ts`).
- **The lesson player** (`src/screens/LessonRunnerScreen.tsx`,
  `src/components/ExerciseBlock.tsx`): teaching cards and every question type
  (choose, fill the gap, translate, word tiles, matching, listen and choose,
  dictation, speaking). Answers that need judgement are checked by the website.
- **Audio for every word** (`src/lib/speech.ts`): clips come from the website, in
  the learner's Spanish (Spain or Latin America) and chosen voice, and are kept in
  the phone's cache.
- **Talk with Luz** (`src/screens/TalkScreen.tsx`): the AI conversation partner.
  Typed, or spoken through the phone's own speech recognizer (Apple's on iPhone,
  Google's on Android), in the learner's Spanish.
- **Review and tools:** today's review and flashcards with spaced repetition,
  stories, news, topics, grammar guides, the verb conjugator, the glossary, DELE
  practice exams, writing with feedback, the placement test, a translator, notes
  and highlights, a daily goal, streak and study reminders.
- **Accounts:** email and password, Sign in with Apple, Google sign-in (hidden until
  its client ids exist), and **School login** for Deep End for Schools students
  (class code, username and password; no email). A guest can try the first lesson
  before making an account.
- **Plans:** Premium is sold in the app, through Apple on iPhone and iPad and
  through Google Play on Android (`src/lib/applePurchases.ts`,
  `src/components/ApplePlans.tsx`), and on the website. The website checks every
  purchase before it opens anything.
- **Screen readers:** Spanish text carries its language (`src/lib/a11yLang.ts`), so
  VoiceOver reads it with a Spanish voice.

Deep End Languages has the lessons, stories, flashcards, grammar guides, exam
practice and study tools for its six courses. It has no Talk with Luz and no tab bar.

## Who can open what

The website decides. The app asks `GET /api/mobile/access` (lengo) with the
learner's session and gets the same answer the website's own pages use: the
learner's plan, a company seat (Deep End for Business) and its pilot level cap,
and Deep End for Schools access. The last answer is kept on the phone, so a paying
learner is not shown the paywall offline (`src/lib/auth/AuthContext.tsx`).

A school student's account carries `school_student` in its session. In that mode
the app hides Talk with Luz, every plan, price and purchase, the feedback survey,
email settings and account deletion, the same as the website's school mode.

## Setup

```
npm install
npx expo start
```

`.env` has the Supabase project URL and publishable key the website uses. Expo Go
runs most of the app; in-app purchases, Sign in with Apple, Google sign-in and
speech recognition need a development or store build. Start with
`EXPO_PUBLIC_APP_VARIANT=languages` to run the Languages app.

Read `AGENTS.md` first: Expo 57 differs from older versions.

## Checks before publishing

```
npx tsx scripts/check-app.ts          # grading, question cap, streak
npx tsx scripts/check-new-course.ts ../lengo/public/app-content/v1/new/es
NODE_OPTIONS=--max-old-space-size=14000 npx tsc --noEmit -p tsconfig.app.json
npm run verify-content
node scripts/check-imports.mjs       # every import resolves, every imported name exists (no install needed)
```

## Lesson content comes from the website repo

Files under `src/lib/` that start with `// Synced from cheneygross-afk/lengo:...`
are copies of the website's files (other courses' lessons, stories, readings,
grammar guides, conjugation, glossary, decks, exams, tools). Edit them there,
never here. `src/content-sync.json` records each synced file's hash.

- By hand: `npm run sync-content -- --from ../lengo`, or one folder at a time with
  `--only src/lib/glossary`.
- `npm run verify-content` fails if a synced file was edited here.
- The website's "Sync content to mobile" job that used to open a sync PR here is
  **not running**, so bundled content drifts until someone syncs by hand. Last
  full sync: 2026-12-13. It now also copies the helpers the English, Japanese and
  Korean lesson files import (`src/lib/lessons/en`, `ja`, `ko` and
  `zh/patch.ts`). If a sync stops on a file that imports something the app
  doesn't have, either add what it imports to the script's lists or add the file
  to its excluded list.

The new Spanish course is not synced at all: the app downloads it.

## Updates and builds

`runtimeVersion` follows the project's fingerprint, so a change to JavaScript only
can go out as an over-the-air update (`eas update`, channels `production` and
`languages`) to store builds with the same fingerprint. Anything that changes
native code needs a new store build: a new package, a change to `package.json`,
`app.json` or `app.config.js` plugins or permissions, or filling in the Google iOS
client id (it adds the Google sign-in plugin).

```
npx eas-cli@latest build --platform ios --profile production      # Spanish app
npx eas-cli@latest build --platform android --profile production  # .aab for Play
npx eas-cli@latest build --platform ios --profile languages       # Deep End Languages
```

EAS bumps the build number on every production build. The public Supabase URL and
key are set in `eas.json` because `.env` is not uploaded to the build servers. The
`preview` profile makes an .apk for testing on an Android phone.

Store listing text, the privacy label and the subscription ids:
`store/app-store-listing.md` and `store/app-store-listing-languages.md`.
Screenshots: `store-assets/`, and the iPad set in the owner's project files
(`deep-end-marketing/ipad-13-screenshots`).

## Owner steps that code can't do

- **Sign in with Apple token revoke** (Apple guideline 5.1.1(v)). The app sends
  Apple's sign-in code to the website, which keeps a token and revokes it when the
  account is deleted. On the website (Netlify) add `APPLE_TEAM_ID`, `APPLE_KEY_ID`
  and `APPLE_PRIVATE_KEY` (a Sign in with Apple key from the Apple Developer
  account), and apply `supabase/schema_apple_signin_tokens.sql` from the lengo repo.
  Until then deletion still works; the token just isn't revoked.
- **Google sign-in.** Works on iPhone and Android once the Google client ids exist;
  the button is hidden until then. Steps: `docs/google-sign-in.md`.
- **Crash reporting.** Errors in the app's own code (including failed promises) go
  to the website's event log with the app version and build. Native crashes are
  only in App Store Connect and the Play Console; what a crash reporter would need
  is written down in `docs/crash-reporting.md`.
- **Store listing.** New listing text and privacy-label answers to paste into App
  Store Connect and Google Play: `docs/store-listing.md`. The app is iPhone only
  from the next store build; read "Devices" there first.
- **Reminder wording.** The study reminders' texts (`src/lib/studyReminder.ts`)
  include two new ones, "Keep your N-day streak" and "It's been a week"; change
  them there if you want other words.
