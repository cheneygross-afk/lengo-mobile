# Turning on "Continue with Google"

The code is finished on both iPhone and Android. The button stays hidden until
the Google client ids exist, and appears by itself in the first store build made
after they are filled in. Nothing else in the code needs to change.

Client ids are not secrets; they are safe to commit.

## 1. Create the client ids (Google Cloud Console)

In Google Cloud Console > APIs & Services > Credentials, in one project (set up
the OAuth consent screen first if the project is new: app name, support email,
and the privacy policy link):

| Client | Type | What to enter | Where it goes |
| --- | --- | --- | --- |
| Web | "Web application" | Nothing special. Note its client id **and** its client secret | The id goes in the app (step 2) and both go in Supabase (step 3) |
| iPhone, Spanish app | "iOS" | Bundle id `com.deependspanish.app` | The id goes in the app (step 2) |
| iPhone, Languages app | "iOS" | Bundle id `com.deependlanguages.app` | The id goes in that app's build settings (step 2) |
| Android, Spanish app | "Android" | Package `com.deependspanish.app` and the SHA-1 of the app's signing certificate | Nowhere: Google matches it by package and signature |
| Android, Languages app | "Android" | Package `com.deependlanguages.app` and its SHA-1 | Nowhere |

For the Android SHA-1, use the certificate people's phones actually see: Play
Console > the app > Setup > App signing > "App signing key certificate" > SHA-1.
To make test builds installed straight from EAS work too, add a second Android
client with the upload key's SHA-1 (`eas credentials` shows it).

## 2. Put the ids in the app

Either of these; the first is easier to keep per app.

**In `eas.json`**, in the `env` block of each build profile, next to the Supabase
settings:

```json
"EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID": "1234-abc.apps.googleusercontent.com",
"EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID": "1234-def.apps.googleusercontent.com"
```

The web id is the same in every profile. The iOS id differs between the Spanish
app's profiles (`production`, `preview`) and the Languages app's (`languages`).

**Or in `src/lib/auth/oauthIds.ts`**, the two constants
`GOOGLE_WEB_CLIENT_ID_IN_CODE` and `GOOGLE_IOS_CLIENT_ID_IN_CODE`. This way holds
one iOS id only, so it suits the Spanish app alone.

What each id does:

- Web id: required on both phones. While it is empty the button is hidden
  everywhere.
- iOS id: required on iPhone only. While it is empty the button is hidden on
  iPhone and still shows on Android. `app.config.js` also turns it into the
  Google sign-in plugin's URL scheme, which is why it must be set at build time.
- Android ids: never typed into the app.

## 3. Supabase

Supabase dashboard > Authentication > Providers > Google: switch it on, paste the
web client id and secret, and add both iOS client ids to "Authorized Client IDs"
(comma separated, after the web id). The app signs in by handing Google's ID
token to Supabase, so Supabase must accept tokens made for each of those ids.

## 4. Build

Make a new store build of each app (`eas build`). The ids are read when the app
is built and the iOS URL scheme is part of the native app, so an over-the-air
update is not enough.

## 5. Check

On an Android phone and an iPhone with the new build: the welcome, log-in and
sign-up screens show "Continue with Google"; signing in lands on Home; signing
out and in again reaches the same account. If Android shows "DEVELOPER_ERROR",
the SHA-1 or package of the Android client is wrong.

Then add "Google" to the sign-in line of the store description
(`docs/store-listing.md`).
