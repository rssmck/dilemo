# Dilemo

[Play Dilemo](https://dilemo.netlify.app/) · the game of human instinct

## What the game is for

The moment that matters is “I’ve had that thought too.” Someone should be able to admit something privately that they would struggle to say out loud, then discover how others relate. Every part of it should give a hit: urgency, curiosity, being conflicted, a little thrill. If it feels like a cracker joke, an icebreaker or a “would you rather”, it’s wrong.

## Principles for future changes

1. **Protect the confession.** No login for Daily. Individual answers never leave the phone in solo play and are never stored. The sky route uses a random per-device seed so it can't be read back into answers. Never equate a rare answer with a bad one.
2. **Make the question earn the tap.** One idea, plain words, understood in two seconds. A specific, recognisable moment with tension between what someone felt and what they showed. Read each question aloud. If you have to read it twice, rewrite it.
3. **Give something back after every answer.** After each Daily answer you guess what most people said, then see the split. The split starts from an editorial estimate for each question, and real votes will take it over. Show percentages only, never headcounts.
4. **Give friends something to compare.** Everyone gets the same first ten each UTC day. The score is a skill separate from your answers: reading the room. Your answers never affect your score.
5. **Make it worth coming back.** One short complete Daily, optional extra rounds, an honest reset time and an easy share. No guilt for missing a day. Daily and sharing stay free. Themed packs are a possible paid product later.
6. **Design for a phone first.** Portrait, thumb-sized controls, no scrolling during play. Lowercase wordmark, lavender field, a night map: matte, grainy, warm lights joined by fine fibres; each answer lights the next stretch of road: crisp stars in a few sizes, constellation lines that stop short of each star, a faint dashed grid. No glow, no sparkle, restrained text. No em dashes, emoji arrows or mascots. Motion should mean something (each answer moves you through the sky) and respect reduced motion.
7. **Respect the different settings.** Solo, a couple and a group need different levels of disclosure. Multiplayer is always one phone each. “Not telling” is always available. After Dark is 18+: intimacy, desire, taboo and dark humour.

## How this release plays

**Daily.** Ten questions. Answer yes or no, then guess whether most people said yes or no, then see the split and which side you're on. 10 points per correct read, 100 max. Each answer moves you through the sky towards a destination constellation, and the results zoom out to show your route. Up to nine extra rounds make 100 questions a day. Only the first round is the shareable Daily score.

**Rooms.** Couples, duel, party and After Dark groups all run as invite-link rooms with everyone on their own phone, side by side or remote. Optional typed names. The moment the last person answers, every answer appears at once with names; “not telling” keeps yours hidden. With two players, each also guesses the other's answer and the room keeps score.

| Mode | Players |
| --- | --- |
| Couples | 2, couples questions |
| Duel | 2, daily questions |
| Party | up to 10, daily questions |
| After Dark | solo, or a room of up to 10. Fifteen rounds of ten |

The browser remembers scores, completed rounds, your sky seed and your typed name on this device. Private browsing or clearing storage resets them. Unfinished rounds start over.

## Privacy

In a room the host's browser receives the votes and sends results to everyone. PeerJS's public server introduces the phones, which then connect directly, so players can see each other's IP addresses. Keep the host tab open. Someone leaving mid-game ends the room. Play with people you trust.

## Hosting

Netlify deploys the root of main in [rssmck/dilemo](https://github.com/rssmck/dilemo) to dilemo.netlify.app. The game is index.html plus peerjs.min.js and its licence; _headers sets security headers. There is no vote service, payment system, account system or cross-device history yet. The vote counter will be a Netlify function storing only per-question yes/no tallies.
