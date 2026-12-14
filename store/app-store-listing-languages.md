# Deep End Languages: App Store Connect listing

> **2026-12-13:** the listing text and the privacy-label answers now live in
> `docs/store-listing.md` (both apps). Where this file and that one differ, that
> one is current. This file keeps the product ids, review notes and screenshots.

App Store Connect app id 6835842589, bundle com.deependlanguages.app. Built from the
same code as the Spanish app (APP_VARIANT=languages, see app.config.js). Courses in
this release: Japanese, French, German, Portuguese, Italian, Korean. Chinese and
English are held back (src/lib/appVariant.ts).

## App information
- **Name** (18/30): Deep End Languages
- **Subtitle** (30/30): Japanese, French, Korean, more
- **Primary category:** Education
- **Secondary category:** Reference
- **Age rating:** 4+ (answer the questionnaire again now that the app has in-app purchases; this app has no Talk with Luz)
- **Price:** Free, with in-app subscriptions: one monthly Premium subscription per
  course through Apple (`com.deependlanguages.app.premium.<course>.monthly`, each
  course in its own subscription group so a learner can hold several). Plans are
  also sold on deependlanguages.com. On Android this app has no in-app billing yet
  (src/lib/applePurchases.ts: Google Play billing is the Spanish app's only).
- **Devices:** iPhone only from the next store build (`supportsTablet` is false in
  app.json since 2026-12-13). Apple refuses that if a build with iPad support was
  already released; see "Devices" in `docs/store-listing.md`.
- **Copyright:** 2026 BBC LLC

## URLs
- **Support URL:** https://deependlanguages.com/support
- **Marketing URL:** https://deependlanguages.com
- **Privacy Policy URL:** https://deependlanguages.com/privacy

## Promotional text (167/170)
Japanese, French, German, Portuguese, Italian and Korean, from your first word to fluent. Tap any word to hear it, and pick up on your phone where you left off online.

## Keywords (97/100)
learn,language,japanese,french,german,korean,italian,portuguese,kanji,hiragana,vocabulary,grammar

## Description
Deep End Languages teaches six languages the way a good tutor would: short, focused lessons that build on each other, with practice right after every new idea. Jump in.

SIX LANGUAGES, BEGINNER TO FLUENT
Japanese, French, German, Brazilian Portuguese, Italian and Korean, each from total beginner up to mastery. Lessons take 4 to 10 minutes and end with quick checks so you know it stuck.

JAPANESE, FROM THE ALPHABETS UP
Start with hiragana and katakana. Every kanji word shows its reading above it, and you can answer in kanji, kana or romaji.

HEAR EVERY WORD
Tap any word in a lesson to hear it said by a native-sounding voice.

PRACTICE THAT MIXES IT UP
Translate, build sentences from word tiles, fill the gap, match, listen and choose, take dictation and speak. Mistakes come back for review.

LESSONS SAVED ON YOUR PHONE
Each level downloads the first time you open it and stays on your phone.

ONE ACCOUNT, EVERYWHERE
Your progress syncs between the app and deependlanguages.com.

## App privacy
The same label as the Spanish app (the table in store/app-store-listing.md): no
tracking; email and name, user id, a random device id sent with analytics events,
user content (writing sent for feedback, typed answers, notes, highlights,
flashcards), product interaction, diagnostics (app errors) and purchase history.
The differences: this app has no Talk with Luz, so no chat text and nothing is
turned into text by Apple's or Google's speech service. Practice recordings stay
on the device.

## Notes for App Review
Sign-in required. Use the existing reviewer account (full access to every course,
login kept in /mnt/project-files/play-store/reviewer-login.txt, never in this repo).

> Deep End Languages is a language-learning app for Japanese, French, German, Portuguese, Italian and Korean. Sign in with the provided account. Subscriptions are under Settings > Premium and on any locked lesson. On Home pick a language, then Lessons > Beginner > the first lesson. Lessons download the first time a level is opened. Tap any word to hear it.

## Screenshots
6.9" iPhone (1320x2868), taken from the iOS Simulator: home with the language pills,
level list, a Japanese lesson card with furigana, a question, the lesson-complete screen.
