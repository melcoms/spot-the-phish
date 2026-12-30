# Spot the Phish

A game about telling real messages from fake ones.

**[phish.melcom.dev](https://phish.melcom.dev/)**

You're Sam. You've just started at Tidewick Furniture, you bank with Fernquill, and your Nana makes too much soup. Over ten days fifty messages arrive, and some of them are after your money. For each one, you decide whether it's real. If it's a phish, you also have to show what gives it away.

You can play at your own pace, in one sitting or over a few weeks. Days open in order, because the story builds on what came before. At the end there's a certificate with your score, to save, share or print.

## Why a made-up world

You can only spot a fake if you know what the real thing looks like. So the game gives you a small life to get to know: a boss, a bank, a phone company, a grandmother. A card with everyone's real addresses is always one tap away. After a few days you know them by heart, which is how it works outside the game too.

It also means that nobody's brand is copied, and that nothing here can be reused against real customers. Nobody owns any of the domains. Links are only drawn, and don't lead anywhere.

## Scoring

|                                                            | Points |
| ---------------------------------------------------------- | ------ |
| Trusting a real message                                    | 2      |
| Catching a phish, and finding something that gives it away | 2      |
| Catching a phish, but not finding out why                  | 1      |
| Getting it wrong                                           | 0      |

You get two taps to find a clue. Every part of a message can be tapped, so the clues don't stand out.

## Adding a day

Each day is a file in `src/story/days` with five messages. A phish lists its clues, either a part of the message or a quote from its text:

```ts
clues: [
  { part: "address", why: "Dashwren texts from 55520. This is somebody's ordinary phone number." },
  { quote: "Pay within 12 hours", why: "The rush is there to stop you from thinking." },
],
```

Then add it to `src/story/days.ts`. The tests check that every clue can be tapped, that real messages come from addresses on the card, and that each day has both kinds. `npm run check-domains` looks up every domain in the game, to make sure nobody owns one.

## Where things are

| Path        | What's in it                                        |
| ----------- | --------------------------------------------------- |
| `src/story` | The world, and the messages of each day             |
| `src/game`  | Rules, scoring and progress, without the page       |
| `src/ui`    | Drawing messages, taking a turn, the end of the day |

There's no server. The game runs in the browser, and the answers and the name on the certificate never leave it. That also means the certificate is only as honest as the person who shows it.

## Run it

```sh
npm install
npm run build
npx wrangler dev
```

`npm run deploy` tests it, builds it and puts it on Cloudflare.

## Credits

The typeface is [Bricolage Grotesque](https://github.com/ateliertriay/bricolage), under the SIL Open Font License in `public/fonts/OFL.txt`.
