// What a message is made of.

export interface Link {
  label: string;
  /** Where it really goes. It's shown next to the label. */
  url: string;
}

/** Something that gives a phish away: a part of the message, or a quote from its text. */
export type Clue = { why: string } & (
  { part: "address" | "subject" | "attachment" } | { quote: string }
);

interface Common {
  channel: "email" | "text";
  /** The name it shows. Anyone can pick any name. */
  from: string;
  address: string;
  subject?: string;
  attachment?: string;
  time: string;
  body: (string | Link)[];
  /** What to remember, shown after the answer. */
  lesson: string;
}

export type Message = Common & ({ isPhish: false } | { isPhish: true; clues: Clue[] });

/** Five messages, played in this order. */
export type Day = Message[];
