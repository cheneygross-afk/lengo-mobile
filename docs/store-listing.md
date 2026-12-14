# Store listing and privacy answers (both apps)

The text to paste into App Store Connect and Google Play, and the answers for
Apple's privacy label and Google's Data safety form. Written from what the code
does as of version 1.0.5 plus the December 2026 fixes. This file replaces the
listing text in `store/app-store-listing.md` and
`store/app-store-listing-languages.md`; those two keep the product ids, review
notes and screenshot notes.

There are two apps built from this one codebase:

| | Deep End (Spanish) | Deep End Languages |
| --- | --- | --- |
| Bundle id / Android package | com.deependspanish.app | com.deependlanguages.app |
| App Store Connect app id | 6833221316 | 6835842589 |
| Teaches | Spanish | Japanese, French, German, Brazilian Portuguese, Italian, Korean |
| Website | deependspanish.com | deependlanguages.com |

## Devices

**iPhone only**, from the next store build: `supportsTablet` is now `false` in
`app.json`.

Check one thing before submitting. Apple does not let an app drop iPad support
once a version that supported iPad has been released. iPad support was switched
on in the code on 2026-12-10. If a build made after that date has already been
released on the App Store, Apple will refuse the iPhone-only build; in that case
set `supportsTablet` back to `true` and upload iPad screenshots instead. If no
such build was released, nothing else is needed and no iPad screenshots are
required.

## Deep End (Spanish app)

- **Name** (23/30): Deep End: Learn Spanish
- **Subtitle** (27/30): Lessons, speaking & stories
- **Category:** Education (secondary: Reference)
- **Price:** Free, with in-app subscriptions

### Promotional text (157/170)
A full Spanish course, from your first hola to fluent. Short lessons, audio for every word, stories at your level, and Luz to practice talking with any time.

### Keywords (98/100)
spanish,learn,language,grammar,verbs,conjugation,vocabulary,flashcards,espanol,speaking,latin,exam

### Description
Deep End teaches Spanish the way a good tutor would: short lessons that build on each other, with practice right after every new idea.

A FULL COURSE, BEGINNER TO FLUENT
Six levels, from Beginner to Mastery, each split into units. A lesson takes a few minutes and ends with a check, so you know it stuck. Every unit closes with a unit check and a short Read and write.

HEAR EVERY WORD
Tap any Spanish word to hear it. Choose Spain or Latin America, and the voice you like, in Settings.

TALK WITH LUZ
Practice real conversation any time with Luz, your AI conversation partner. Type or speak; she answers in Spanish at your level and corrects your mistakes as you go.

PRACTICE THAT MIXES IT UP
Translate, build sentences from word tiles, fill the gap, match, listen and choose, take dictation and speak. Mistakes come back for review.

STORIES, NEWS AND TOPICS
Stories and news at your level, with every word one tap from its meaning. Or pick a topic you care about and learn its words.

FLASHCARDS AND STUDY TOOLS
Words you learn go into spaced-repetition review. Verb conjugator, glossary, grammar guides, practice exams, and a translator.

LEARN OFFLINE
Download a unit, with its audio, and keep learning with no connection.

GENTLE REMINDERS
Turn on study reminders and the app nudges you when your streak is about to end. Turn them off any time in your phone's notification settings.

ONE ACCOUNT, EVERYWHERE
Sign in with Apple or email. Your progress and flashcards sync between the app and deependspanish.com.

FREE TO START
Try a lesson before you sign up, and the opening lessons are free. Deep End Premium opens the whole course and every study tool, as a monthly or yearly subscription.

Payment is charged to your Apple ID. Subscriptions renew automatically unless cancelled at least 24 hours before the end of the period. Manage or cancel in your Apple ID settings.
Terms of Use: https://deependspanish.com/terms
Privacy Policy: https://deependspanish.com/privacy

Notes on this text:
- The course's size is not given as a number of lessons or hours on purpose: the
  app downloads the course from the website, and the count changes as lessons
  are added. Inside the app every count comes from the downloaded course.
- Add "Google" to the sign-in line only after Google sign-in is live
  (`docs/google-sign-in.md`).
- For Google Play, replace the payment paragraph with: "Payment is charged to
  your Google Play account. Subscriptions renew automatically unless cancelled
  before the end of the period. Manage or cancel in Google Play under Payments &
  subscriptions."

### Plans (as the app sells them)
- Free: a try-out lesson without an account, and the course's free opening lessons
  with a free account.
- Deep End Premium for Spanish: monthly or yearly, bought in the app through Apple
  or Google Play (`com.deependspanish.app.premium.es.monthly` and `.yearly`). The
  app shows the store's own price. The website sells the same plan.
- Deep End for Schools students are never shown plans or prices (the school pays).

## Deep End Languages

- **Name** (18/30): Deep End Languages
- **Subtitle** (30/30): Japanese, French, Korean, more
- **Category:** Education (secondary: Reference)
- **Price:** Free, with in-app subscriptions

### Promotional text (167/170)
Japanese, French, German, Portuguese, Italian and Korean, from your first word to fluent. Tap any word to hear it, and pick up on your phone where you left off online.

### Keywords (97/100)
learn,language,japanese,french,german,korean,italian,portuguese,kanji,hiragana,vocabulary,grammar

### Description
Deep End Languages teaches six languages the way a good tutor would: short, focused lessons that build on each other, with practice right after every new idea.

SIX LANGUAGES, BEGINNER TO FLUENT
Japanese, French, German, Brazilian Portuguese, Italian and Korean, each from total beginner up to mastery. Lessons are short and end with quick checks so you know it stuck.

JAPANESE AND KOREAN, FROM THE ALPHABETS UP
Start with hiragana and katakana, or with Hangul. In Japanese, kanji words show their reading above them.

HEAR EVERY WORD
Tap any word in a lesson to hear it.

PRACTICE THAT MIXES IT UP
Translate, build sentences from word tiles, fill the gap, match, listen and choose, take dictation and speak. Mistakes come back for review.

STORIES AND STUDY TOOLS
Stories at your level, grammar guides, verb conjugators, flashcards and practice exams.

GENTLE REMINDERS
Turn on study reminders and the app nudges you when your streak is about to end. Turn them off any time in your phone's notification settings.

ONE ACCOUNT, EVERYWHERE
Your progress syncs between the app and deependlanguages.com.

FREE TO START
The opening lessons of every language are free. Premium is sold one language at a time, as a monthly subscription.

Payment is charged to your Apple ID. Subscriptions renew automatically unless cancelled at least 24 hours before the end of the period. Manage or cancel in your Apple ID settings.
Terms of Use: https://deependlanguages.com/terms
Privacy Policy: https://deependlanguages.com/privacy

Notes on this text:
- Chinese and English courses exist in the code but are switched off in this
  release (`src/lib/appVariant.ts`), so they are not listed.
- Plans: one monthly Premium subscription per language through Apple
  (`com.deependlanguages.app.premium.<course>.monthly`). On Android this app has
  no in-app billing yet; plans are bought on deependlanguages.com. Leave the
  payment paragraph out of the Google Play text.
- Which study tools each language has differs a little; the "Stories and study
  tools" line names only what several languages share. Check it against the app
  before pasting.

## Privacy label (Apple) and Data safety (Google Play)

The same answers for both apps, except where marked "Spanish app only".

**Does the app track people? No.** There is no advertising SDK, no advertising id,
and nothing is shared with data brokers or used to follow people into other
companies' apps or sites.

### Data collected, linked to the person

| Apple category | What it is in this app | Purpose |
| --- | --- | --- |
| Contact Info: Email Address | The email used to sign up or sign in (or the one Apple or Google passes on) | App Functionality |
| Contact Info: Name | The first name from Sign in with Apple or Google, or the username typed in Settings | App Functionality |
| Identifiers: User ID | The account id | App Functionality, Analytics |
| Identifiers: Device ID | A random id the app makes itself and keeps on the phone. It is sent with every usage event, and with study days, so a guest's try-out lesson can be joined to the account made afterwards. It is not the advertising id | Analytics, App Functionality |
| User Content: Other User Content | Writing sent for feedback, typed answers sent for checking, notes, highlights, flashcards, text typed into the translator. Spanish app only: what the learner types or says to Luz, as text | App Functionality |
| Usage Data: Product Interaction | Screens and steps used (lesson started and finished, onboarding steps, paywall views, sign-ins, reminder opened), lesson completions, streak and study minutes | Analytics, App Functionality |
| Diagnostics: Crash Data | Errors in the app's own code: the error message, the first lines of where it happened, the screen it happened on, and the app version, build number, update id and phone system (iOS or Android and its version). Sent to Deep End's own website, not to a crash-reporting company | App Functionality, Analytics |
| Purchases: Purchase History | The subscription bought through the store, checked and recorded by the website | App Functionality |

### Not collected
Location, contacts, photos or videos, health and fitness, financial details (the
stores handle payment), browsing or search history, advertising data, the
advertising id. Practice voice recordings stay on the phone and are not uploaded.

### Things to say plainly in the privacy policy
- **AI.** Writing sent for feedback and typed answers sent for checking are
  processed by an AI provider through the website. Spanish app only: so is the
  chat with Luz. Apple asks apps to say when personal data goes to a third-party
  AI; the privacy policy should name the provider.
- **Speech to text (Spanish app only).** When a learner talks to Luz out loud,
  the phone's own speech service turns the audio into text: Apple's on iPhone,
  Google's on Android. The audio may go to their servers. Deep End's servers only
  get the text.
- **Voices.** Words are normally played from Deep End's own recordings. When a
  recording cannot be fetched, the phone's built-in voice reads the word instead;
  that happens on the phone.
- **Reminders.** Study reminders are scheduled on the phone itself. The app does
  not register for remote push notifications and no notification token is
  collected.
- **Crash data from the stores.** Apple and Google collect their own crash
  reports from people who agreed to share them; that is their collection, shown
  in App Store Connect and the Play Console, and is not part of this label.
- **Schools.** Deep End for Schools students can be under 13: no Luz, no
  purchases, no survey, and the account has no email address.

### Google Play Data safety form
Same answers. Data is encrypted in transit. People can delete their account and
data in the app (Settings > Delete account) or ask at the support page of the
app's website.

### Age rating
Answer the questionnaire again for this version. The Spanish app has an AI chat
partner (Luz) and in-app purchases; the Languages app has in-app purchases.
