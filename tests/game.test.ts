import assert from "node:assert/strict";
import { test } from "node:test";
import { Journey } from "../src/game/journey.ts";
import { Round } from "../src/game/round.ts";
import { shareDay } from "../src/game/share.ts";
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
    shareDay(3, round),
    "Spot the Phish, day 3: 5/10\n🎣🟡🔴🟢🔴\nhttps://phish.melcom.dev/",
  );
});

test("carries on where the player left off", () => {
  const round = new Round([phish, real], [{ call: "phish", foundClue: true }]);
  assert.equal(round.current, real);
});

test("days open one after another", () => {
  const caught = { call: "phish", foundClue: true } as const;
  const journey = new Journey([[phish], [phish], [phish]], [[caught]]);
  assert.equal(journey.next, 1);
  assert.deepEqual(
    [0, 1, 2].map((i) => journey.isOpen(i)),
    [true, true, false],
  );
  assert.equal(journey.isOver, false);
});

test("the story is over after its last day", () => {
  const caught = { call: "phish", foundClue: true } as const;
  const fooled = { call: "real", foundClue: false } as const;
  const journey = new Journey([[phish], [phish, real]], [[caught], [fooled, fooled]]);
  assert.equal(journey.isOver, true);
  assert.equal(journey.isOpen(1), true);
  assert.deepEqual([journey.score, journey.best, journey.messages], [4, 6, 3]);
  assert.deepEqual(journey.phish, { caught: 1, total: 2 });
});
