# Deep End (Spanish app): App Store and Google Play listing

> **2026-12-13:** the listing text and the privacy-label answers now live in
> `docs/store-listing.md` (both apps). Where this file and that one differ, that
> one is current. This file keeps the product ids, review notes and screenshots.

The store listing for the Spanish app, matched to what the app does as of version
1.0.5 plus the December 2026 audit fixes. Character counts are checked against
Apple's limits. The other app, Deep End Languages (Japanese, French, German,
Portuguese, Italian, Korean), has its own listing: `store/app-store-listing-languages.md`.

Japanese is NOT in this app any more. It moved to Deep End Languages, so nothing
here should mention Japanese, hiragana, katakana or kanji.

## App information
- **Name** (23/30): Deep End: Learn Spanish
- **Name on the home screen:** Deep End
- **Subtitle** (27/30): Lessons, speaking & stories
- **Bundle ID / Android package:** com.deependspanish.app
- **App Store Connect app id:** 6833221316
- **Primary category:** Education
- **Secondary category:** Reference
- **Price:** Free, with in-app subscriptions (below)
- **Copyright:** 2026 BBC LLC
- **Devices:** iPhone only from the next store build (`supportsTablet` is false in
  app.json since 2026-12-13). Apple refuses that if a build with iPad support was
  already released; see "Devices" in `docs/store-listing.md`.
- **Age rating:** answer Apple's questionnaire again for this version. The app now
  has Talk with Luz (an AI chat partner) and in-app purchases, which the newer
  questionnaire asks about. Do not carry over the old 4+ answer without checking.

## URLs
- **Support URL:** https://deependspanish.com/support
- **Marketing URL:** https://deependspanish.com
- **Privacy Policy URL:** https://deependspanish.com/privacy
- **Terms of Use (EULA):** https://deependspanish.com/terms (required for
  auto-renewing subscriptions; it is also linked in the description and on the
  in-app paywall)

## Promotional text (157/170)
A full Spanish course, from your first hola to fluent. Short lessons, audio for every word, stories at your level, and Luz to practice talking with any time.

## Keywords (98/100)
spanish,learn,language,grammar,verbs,conjugation,vocabulary,flashcards,espanol,speaking,dele,latin

(Words already in the app name, "Deep", "End", "Learn" and "Spanish", are indexed
automatically. "spanish" and "learn" can be swapped for other terms if you want
the room.)

## Description (1756/4000)
Deep End teaches Spanish the way a good tutor would: short lessons that build on each other, with practice right after every new idea.

A FULL COURSE, BEGINNER TO FLUENT
Six levels, each in seven units. A lesson takes a few minutes and ends with a check, so you know it stuck. Every unit closes with a unit check and a short Read and write.

HEAR EVERY WORD
Tap any Spanish word to hear it. Choose Spain or Latin America, and the voice you like, in Settings.

TALK WITH LUZ
Practice real conversation any time with Luz, your AI conversation partner. Type or speak; she answers in Spanish at your level and corrects your mistakes as you go.

PRACTICE THAT MIXES IT UP
Translate, build sentences from word tiles, fill the gap, match, listen and choose, take dictation and speak. Mistakes come back for review.

STORIES, NEWS AND TOPICS
Stories and news at your level, with every word one tap from its meaning. Or pick a topic you care about and learn its words.

FLASHCARDS AND STUDY TOOLS
Words you learn go into spaced-repetition review. Verb conjugator, glossary, grammar guides, DELE practice exams, and a translator.

LEARN OFFLINE
Download a unit, with its audio, and keep learning with no connection.

ONE ACCOUNT, EVERYWHERE
Sign in with Apple or email. Your progress and flashcards sync between the app and deependspanish.com.

FREE TO START
The opening lessons are free. Deep End Premium opens the whole course and every study tool, as a monthly or yearly subscription.

Payment is charged to your Apple ID. Subscriptions renew automatically unless cancelled at least 24 hours before the end of the period. Manage or cancel in your Apple ID settings.
Terms of Use: https://deependspanish.com/terms
Privacy Policy: https://deependspanish.com/privacy

(Add "Google" to the sign-in line once Google sign-in is live; it is hidden until
the Google client ids exist. "Learn offline" is true from the build or update that
carries the December 2026 audit fixes.)

For Google Play, use the same description with the payment paragraph changed to:
"Payment is charged to your Google Play account. Subscriptions renew automatically
unless cancelled before the end of the period. Manage or cancel in Google Play
under Payments & subscriptions."

## Subscriptions (in-app purchase)
The app sells Premium itself, on both stores (src/lib/applePurchases.ts). The
"Get Premium on the website" link is only an extra where the store allows one.

- **Apple (StoreKit), one subscription group for Spanish:**
  - `com.deependspanish.app.premium.es.monthly`
  - `com.deependspanish.app.premium.es.yearly`
- **Google Play Billing:** the app looks for any of
  `com.deependspanish.app.premium.es.monthly`, `com.deependspanish.app.premium.es.yearly`,
  `com.deependspanish.app.premium.es` or `premium_es` (one Play subscription can
  hold both a monthly and a yearly base plan).
- The price shown in the app is the store's own, so nothing here fixes a number.
  The website's price is $9 a month or $90 a year; keep the store prices in step.
- Every purchase is checked by the website before it opens anything
  (`/api/mobile/apple/purchase`, `/api/mobile/google/purchase`). Renewals,
  cancellations and refunds reach the website from the stores.
- The paywall shows the price, the period, auto-renewal wording, Restore
  purchases, Terms of Use and Privacy Policy, as Apple's guideline 3.1.2 asks.
- Each subscription needs its own review screenshot and a localized name and
  description in App Store Connect.
- Deep End for Schools students are never shown plans or prices (the school pays).

## App privacy (Apple's privacy label, and Google Play's Data safety form)
Worked out from what the code does. **Tracking: No** (no ad SDKs, no data shared
with data brokers, nothing used to follow people across other companies' apps).

Data collected and linked to the user:

| Apple category | What it is in this app | Purpose |
| --- | --- | --- |
| Contact Info: Email Address | Sign-up and sign-in (email, or the address Apple or Google passes on) | App Functionality |
| Contact Info: Name | The first name from Sign in with Apple or Google, or the username typed in Settings | App Functionality |
| Identifiers: User ID | The account id | App Functionality, Analytics |
| Identifiers: Device ID | A random id the app makes and keeps on the phone (`deepend-device-id`, src/lib/analytics.ts), sent with every analytics event so a guest's try-out lesson can be joined to the account made afterwards. It is not the advertising id | Analytics |
| User Content: Other User Content | What the learner types to Luz (chat text), writing sent for feedback, typed answers sent for checking, notes, highlights and flashcards | App Functionality |
| Usage Data: Product Interaction | Lesson started and finished, onboarding steps, paywall views, sign-ins (the website's event log) and lesson completions, streak and study minutes | Analytics, App Functionality |
| Diagnostics: Crash Data and Other Diagnostic Data | App errors caught by the app's own error screen are sent to the website's event log with the build number (src/components/ErrorBoundary.tsx) | Analytics |
| Purchases: Purchase History | The subscription bought through the store, checked and recorded by the website | App Functionality |

Things to state plainly in the privacy policy and, where the form asks, in the label:

- **Luz's speech goes to Apple or Google.** When a learner talks to Luz out loud,
  the phone's own speech service turns the audio into text: Apple's on iPhone and
  iPad, Google's on Android. The audio may be sent to their servers. Deep End's
  servers only ever get the text. The microphone and speech-recognition prompts in
  app.json say this.
- **Luz chat text, writing and typed answers are processed by an AI provider**
  through the website (`/api/talk`, `/api/writing-feedback`, `/api/check-answer`).
  Apple asks apps to say when personal data is shared with third-party AI; the
  privacy policy should name the provider.
- **Practice recordings stay on the device.** They are not uploaded.
- **Words sent for audio or translation** (`/api/pronounce`, `/api/translate`) are
  lesson text or what the learner typed into the translator. Declare the
  translator text under Other User Content unless the routes are confirmed not to
  keep it.
- **Not collected:** location, contacts, photos, health, financial details (the
  stores handle payment), browsing history, advertising data.
- **Deep End for Schools students** (under 13 possible): no Luz, no purchases, no
  survey, and the account has no email address.

Account deletion: Settings > Delete account, in the app. It cancels any website
subscription, deletes the account and its data, and (once the Apple key is set
up on the website, see the README) revokes the Sign in with Apple token.

Google Play's Data safety form takes the same answers: data is encrypted in
transit, and users can ask for deletion in the app or at
https://deependspanish.com/support.

## Screenshots
- **iPhone 6.9" (1320 x 2868):** required. Current files: `store-assets/ios/`.
  Retake any that still show the old course list or the old Home.
- **iPad 13" (2064 x 2752):** only needed if iPad support has to stay (see Devices).
  They exist in the owner's project files: `deep-end-marketing/ipad-13-screenshots`.
- **Google Play phone:** `store-assets/play/`.
- Suggested set: Home with "Up next", a unit of the course, a lesson question,
  Talk with Luz, a story with a tapped word, flashcards.

## Notes for App Review
Apple needs a working login. Use the dedicated reviewer account (its login is
kept in the owner's project files, never in this repo) and enter it in App Store
Connect's "Sign-in required" fields.

Suggested review note:
> Deep End teaches Spanish. You can try the first lesson without an account from the welcome screen, or sign in with the provided account, which has Premium. Lessons are on the Learn tab; Talk with Luz (an AI conversation partner) is on the Talk tab; the subscriptions are under Settings > Premium and on any locked lesson. Account deletion is at the bottom of Settings. The microphone is used only for optional speaking practice and for talking to Luz.

## Before the next submission
1. Check whether iPad support can be dropped (Devices, above); if not, set
   `supportsTablet` back to true and upload the iPad screenshots.
2. Answer the age-rating questionnaire again (AI chat, in-app purchases).
3. Update the privacy label to the table above (Device ID, Diagnostics and the
   Luz and writing text are new since the first submission).
4. Apply the website's Sign in with Apple key and table (README, "Owner steps") so
   account deletion revokes the Apple token, which guideline 5.1.1(v) requires.
5. Google sign-in stays hidden until the Google client ids are created and filled
   in (`docs/google-sign-in.md`). That needs a new store build.
