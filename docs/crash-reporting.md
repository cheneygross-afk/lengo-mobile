# Crash and error reporting

What the app reports today, how to read a report, and what is still missing.
No paid service and no new account is involved.

## What is reported

Every error in the app's own JavaScript code is sent to the website's event log
(`https://deependspanish.com/api/analytics/track`, the same place as the usage
events) as an `app_error` event:

| Kind (`where`) | When |
| --- | --- |
| `render` | A screen failed to draw and the app showed its "Something went wrong" screen |
| `global` | An error nothing caught; on a store build this closes the app, so it is saved on the phone first and sent the next time the app opens |
| `promise` | A promise failed and nothing handled it (new on 2026-12-13). At most 8 a run, and the same message is sent once |

Each event carries:

- the error's name and message, and the first lines of its stack
- the screen the learner was on
- `version` (for example 1.0.5) and `build` (the store build number)
- `os` (ios or android, and its version)
- `update` (the id of the over-the-air update that was running; empty when it
  was the code shipped inside the store build), `runtime` and `channel`

The code is in `src/components/ErrorBoundary.tsx` and `src/lib/analytics.ts`
(`trackError`). The event's details are capped at about 1,750 characters, so long
stacks are cut.

## Reading a stack (source maps)

Store builds run compiled code, so a stack line looks like
`index.android.bundle:1:234567` instead of a file name. To turn it back into a
file and line:

1. Find the code that was running: the event's `update` id, or its `build` number
   when `update` is empty.
2. Get that code's source map. For an over-the-air update, export it again from
   the same commit with `npx expo export --source-maps` (the map is written next
   to the bundle in `dist/`). For a store build, EAS keeps the build's artifacts.
3. Look the line and column up in the map (for example with the `source-map`
   package's command-line tool, or `npx metro-symbolicate <map file>` with the
   stack pasted in).

Nothing uploads source maps automatically. That would need a service to upload
them to, which the app does not have.

## What is not reported: native crashes

A crash below the JavaScript code (the app closing because of a fault in native
code, running out of memory, or being stopped at launch) never reaches the code
above, so it is not in the event log.

These are already collected for free by the stores, from people who agreed to
share them:

- **Apple:** App Store Connect > the app > TestFlight or Analytics > Crashes, and
  Xcode > Window > Organizer > Crashes.
- **Google:** Play Console > the app > Quality > Android vitals > Crashes and ANRs.

To get native crashes into one place with full stacks, the usual choice is
Sentry. It was **not installed** (the task was to add no new package and no new
account). Doing it would need exactly this:

1. A Sentry account and a project for React Native; note its DSN, organization
   and project names. The free plan covers a small app.
2. `npx expo install @sentry/react-native` (a new native dependency).
3. In `app.json`, add `"@sentry/react-native/expo"` to `plugins` with the
   organization and project names.
4. In `metro.config.js`, switch to `getSentryExpoConfig` from
   `@sentry/react-native/metro` so source maps get the ids Sentry needs.
5. In `App.tsx`, call `Sentry.init({ dsn })` before anything else and wrap the
   root component with `Sentry.wrap`.
6. Add a `SENTRY_AUTH_TOKEN` secret to EAS so builds and updates upload source
   maps.
7. Make a new store build of both apps (a native dependency changes the
   fingerprint, so it cannot go out as an over-the-air update).
8. Add Sentry to the privacy label's Crash Data row as a third party, and name it
   in the privacy policy.
