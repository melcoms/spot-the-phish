// Cuts a message into pieces that can be tapped, so that a clue doesn't stand out by being one.
import type { Clue, Message } from "../story/message.ts";

export interface Piece {
  text: string;
  /** The clue in this piece, if there is one. */
  clue?: Clue;
}

const SENTENCE_END = /(?<=[.!?:])\s+/;

const splitSentences = (text: string): Piece[] =>
  text
    .split(SENTENCE_END)
    .filter((sentence) => sentence !== "")
    .map((sentence) => ({ text: sentence }));

const cluesOf = (message: Message): Clue[] => (message.isPhish ? message.clues : []);

/** The clue about a part of the message, such as its subject. */
export const clueAbout = (
  message: Message,
  part: "address" | "subject" | "attachment",
): Clue | undefined => cluesOf(message).find((clue) => "part" in clue && clue.part === part);

/** Splits text into sentences, and cuts out the quotes that are clues. */
export function cutText(message: Message, text: string): Piece[] {
  const first = cluesOf(message)
    .flatMap((clue) => ("quote" in clue ? [{ clue, at: text.indexOf(clue.quote) }] : []))
    .filter(({ at }) => at >= 0)
    .sort((a, b) => a.at - b.at)[0];
  if (!first || !("quote" in first.clue)) return splitSentences(text);
  const { clue, at } = first;
  const end = at + clue.quote.length;
  return [
    ...splitSentences(text.slice(0, at)),
    { text: clue.quote, clue },
    ...cutText(message, text.slice(end)),
  ];
}
