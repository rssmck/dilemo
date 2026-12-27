# Dilemo

[Play Dilemo](https://rssmck.github.io/dilemo/)

## What the game is for

The moment that matters is “I’ve had that thought too.” Someone should be able to admit something privately that they would struggle to say out loud, then discover how others relate. A player should feel curious about a friend’s experience without needing to know their answers.

## Principles for future changes

1. **Protect the confession.** No login for Daily. Keep individual answers off the server and out of local storage, analytics and shared results. State where social play has different privacy limits. Never equate a rare answer with a bad one.
2. **Make the question earn the tap.** Use a specific, recognisable moment with a tension between what someone felt and what they showed. Prefer “have you ever offered to help because you were sure they’d say no?” to “are you generous?” Read each question aloud. Cut filler, obvious choices, vague hypotheticals and assumptions about relationships, work or family. Never inflate the bank with every possible combination of choices.
3. **Give something back after every answer.** Recognition is the main reward. Current solo rarity labels are editorial game ratings. Only refer to actual players when real responses support the claim. Never fabricate counts. A genuine population comparison is still missing in solo play.
4. **Give friends something safe to compare.** Everyone gets the same first ten each UTC day. Score a skill separate from the personal answer. The current challenge asks players to recognise their own hesitation. The game should still work without a crowd. Keep the anagram retired.
5. **Make it worth coming back.** One short complete Daily, optional extra rounds, an honest reset time and an easy share. No pressure to disclose, no guilt for missing a day. Keep the daily ten and basic sharing free. Additional themed packs are a possible paid product, with no checkout in this version.
6. **Design for a phone first.** A portrait iPhone screen, thumb-sized controls, a stable layout and no scrolling during normal play. Keep the lowercase wordmark, lavender field, slow liquid contours drawn in dashes and restrained text. No em dashes, emoji arrows, mascots, monospaced labels, slogans or floating node decorations. Motion should communicate state and respect reduced motion.
7. **Respect the different settings.** A solo confession, a couple passing a phone and a group of friends need different levels of disclosure. After Dark is 18+ and includes intimacy, moral tension and dark humour. Offer a pass and make individual sharing an explicit choice every turn.

## How this release plays

The player answers yes or no to a pair of confessions. Each answer gets a fixed rarity band. Each question is timed separately, excluding time with the tab hidden. The player calls which question took longer. The reveal shows both times, rounded to tenths of a second. Reading speed and distractions affect the result. It is not a personality test.

| Call | Correct | Incorrect | Equal time |
| --- | ---: | ---: | ---: |
| Regular | +10 | 0 | +10 |
| Double | +20 | −10 | +10 |

Scores stay between 0 and 100. The liquid shapes grow with relative answer time on the reveal and join on a correct call or a tie. The score screen reflects points earned. Five calls complete the Daily. Only the first round is the shareable Daily score.

Daily has 300 prompts split into three pools. The first ten rotate over 30 days. Up to nine extra rounds bring the total to 100 per UTC day. Someone who answers all 100 daily will encounter previous prompts on day four. The browser remembers scores, completed rounds and social deck positions on this device. Private browsing or clearing storage can reset them. Unfinished rounds start over.

| Mode | How to play |
| --- | --- |
| Duel | Pass a phone. Guess whether the other person agreed. |
| Couples | Take turns on one phone. Agreement appears after both answers. Share your own answer per turn if you choose. |
| Party | Three to ten people pass one phone. Show the room split. Optional toasts work with any drink. |
| After Dark | Play solo, pass a phone between two people or create an invite link for up to ten players. Fifteen rounds of ten. |

## Privacy and release checks

In an invite room the host’s browser receives the votes. PeerJS facilitates the connection. Participants may expose IP addresses. Keep the host tab open. A disconnected participant can end the game. A unanimous answer is shown. Mixed votes and passes hide the collective answer. A player may separately opt to identify their own answer by player number. Small groups may infer other answers, particularly with two people. Play with people you trust.

Before publishing, test the real tap sequence, correct and incorrect calls, ties, reload, a full 100-question day, first and last adult packs, pass, optional sharing, mixed votes and unanimous answers on two browsers. Verify the public URL after GitHub Pages builds.

## Hosting

The public site is built from the root of main in [rssmck/dilemo](https://github.com/rssmck/dilemo). The game runs in index.html with peerjs.min.js and its licence. There is no current central vote service, payment system, account system or cross-device history. Real aggregate data would need a privacy-preserving service, explicit disclosure and minimum sample sizes.
