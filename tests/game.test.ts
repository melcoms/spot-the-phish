import assert from "node:assert/strict";
import { test } from "node:test";
import { dayNumber, storyFor } from "../src/game/calendar.ts";
import { Round } from "../src/game/round.ts";
import { shareText } from "../src/game/share.ts";
import type { Message } from "../src/story/message.ts";

const common = {
  channel: "text" as const,
  from: "A",
  address: "1",
  time: "9 AM",
  body: [],
  lesson: "",
};
const real: Message = { ...common, isPhish: false };
const phish: Message = { ...common, isPhish: true, clues: [{ part: "address", why: "" }] };

test("proving a phish is worth more than guessing it", () => {
  const round = new Round([phish, phish, phish, real, real]);
  round.record({ call: "phish", foundClue: true });
  round.record({ call: "phish", foundClue: false });
  round.record({ call: "real", foundClue: false });
  round.record({ call: "real", foundClue: false });
  round.record({ call: "phish", foundClue: false });
  assert.equal(round.score, 2 + 1 + 0 + 2 + 0);
  assert.equal(round.best, 10);
  assert.equal(round.current, undefined);
  assert.equal(
    shareText(3, round),
    "Spot the Phish #3: 5/10\n🎣🟡🔴🟢🔴\nhttps://phish.melcom.dev/",
  );
});

test("carries on where the player left off", () => {
  const round = new Round([phish, real], [{ call: "phish", foundClue: true }]);
  assert.equal(round.current, real);
});

test("a new day starts at midnight, and the story starts over when it runs out", () => {
  assert.equal(dayNumber(new Date(2026, 11, 30, 23, 59)), 1);
  assert.equal(dayNumber(new Date(2026, 11, 31, 0, 1)), 2);
  assert.equal(dayNumber(new Date(2020, 0, 1)), 1);
  const days = [[real], [phish]];
  assert.equal(storyFor(2, days), days[1]);
  assert.equal(storyFor(3, days), days[0]);
});
