import assert from "node:assert/strict";
import { test } from "node:test";
import { cutText } from "../src/game/pieces.ts";
import { DAYS } from "../src/story/days.ts";
import type { Message } from "../src/story/message.ts";
import { CONTACTS } from "../src/story/world.ts";

const realAddresses = CONTACTS.flatMap(({ people }) => people.flatMap((p) => p.addresses)).map(
  (address) => address.replace("text from ", ""),
);
const nameOf = (message: Message, day: number) => `day ${day + 1}, ${message.from}`;
const everyMessage = DAYS.flatMap((day, i) =>
  day.map((message) => ({ message, name: nameOf(message, i) })),
);

test("every day has five messages, with both kinds among them", () => {
  for (const [i, day] of DAYS.entries()) {
    const phish = day.filter((message) => message.isPhish).length;
    assert.equal(day.length, 5, `day ${i + 1}`);
    assert.ok(phish > 0 && phish < 5, `day ${i + 1}`);
  }
});

test("real messages come from addresses on the card", () => {
  for (const { message, name } of everyMessage) {
    if (!message.isPhish) assert.ok(realAddresses.includes(message.address), name);
  }
});

test("a phish from an address that isn't on the card says so", () => {
  for (const { message, name } of everyMessage) {
    if (!message.isPhish || realAddresses.includes(message.address)) continue;
    assert.ok(
      message.clues.some((clue) => "part" in clue && clue.part === "address"),
      name,
    );
  }
});

test("every clue can be tapped, exactly once", () => {
  for (const { message, name } of everyMessage) {
    if (!message.isPhish) continue;
    const texts = message.body.map((part) => (typeof part === "string" ? part : part.url));
    const tappable = texts.flatMap((text) =>
      cutText(message, text).flatMap(({ clue }) => clue ?? []),
    );
    for (const clue of message.clues) {
      if ("quote" in clue) {
        assert.equal(tappable.filter((c) => c === clue).length, 1, `${name}: ${clue.quote}`);
      } else {
        assert.ok(message[clue.part], `${name}: ${clue.part}`);
      }
    }
  }
});

test("cutting a message up loses nothing", () => {
  for (const { message, name } of everyMessage) {
    for (const part of message.body) {
      if (typeof part !== "string") continue;
      const joined = cutText(message, part)
        .map((piece) => piece.text)
        .join("");
      assert.equal(joined.replace(/\s/g, ""), part.replace(/\s/g, ""), name);
    }
  }
});
