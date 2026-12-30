// Looks up every domain in the game in the public registry, to make sure that nobody owns one.
import { CONTACTS } from "../src/story/world.ts";
import { DAYS } from "../src/story/days.ts";

const REGISTRY = "https://rdap.verisign.com/com/v1/domain/";
const NOT_FOUND = 404;

const messages = DAYS.flat();
const mentions = [
  ...CONTACTS.flatMap(({ people }) => people.flatMap((person) => person.addresses)),
  ...messages.map((message) => message.address),
  ...messages.flatMap(({ body }) => body.map((part) => (typeof part === "string" ? "" : part.url))),
];
/** The registered part: "b.com" in "x@b.com" and "a.b.com/path". */
const domains = new Set(
  mentions.flatMap((text) => /([a-z0-9-]+\.com)(?:\/|$)/.exec(text)?.[1] ?? []),
);

let taken = 0;
for (const domain of domains) {
  const { status } = await fetch(REGISTRY + domain);
  if (status === NOT_FOUND) continue;
  taken++;
  console.log(`${domain} belongs to someone (${status})`);
}
console.log(`${domains.size - taken} of ${domains.size} domains are free.`);
process.exitCode = taken > 0 ? 1 : 0;
