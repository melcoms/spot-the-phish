import type { Day } from "../message.ts";

export const day: Day = [
  {
    channel: "email",
    from: "Halden Timber",
    address: "accounts@haldentimber.com",
    subject: "Invoice 2041 for this week's oak",
    attachment: "invoice-2041.pdf",
    time: "8:40 AM",
    body: [
      "Good morning Sam,",
      "Here's the invoice for Thursday's delivery, 24 oak boards as ordered. Our bank details are the same as always, and you have 30 days.",
      "Greetings to Ben's chair,",
      "Ingrid, Halden Timber",
    ],
    isPhish: false,
    lesson: "You know them, you got the wood, and nothing about how you pay them has changed.",
  },
  {
    channel: "email",
    from: "Halden Timber",
    address: "accounts@haldentirnber.com",
    subject: "New bank details for invoice 2041",
    time: "11:26 AM",
    body: [
      "Good morning Sam,",
      "We've changed banks. Please pay invoice 2041 to the new account below, and use it from now on.",
      "Account name: H. Timber Trading. Account number: 5550 0184 22.",
      "Please confirm when it's done, as the old account closes today.",
      "Ingrid, Halden Timber",
    ],
    isPhish: true,
    clues: [
      {
        part: "address",
        why: 'It says "haldentirnber". An r and an n side by side look just like an m.',
      },
      { part: "subject", why: "New bank details by email should always make you stop." },
      { quote: "Account name: H. Timber Trading", why: "That isn't the company's name." },
      {
        quote: "the old account closes today",
        why: "It rushes you past the one thing you should do, which is call them.",
      },
    ],
    lesson:
      "This is one of the costliest scams there is. Before you pay a new account, call the company on a number you already have.",
  },
  {
    channel: "text",
    from: "Nana June",
    address: "(555) 555-0112",
    time: "12:30 PM",
    body: [
      "Sam dear, how do I make the letters on this phone bigger. Mr Abbott did something and now everything is tiny",
    ],
    isPhish: false,
    lesson: "It's really Nana, with a real problem. Call her. It'll take a while.",
  },
  {
    channel: "email",
    from: "Amberly Flood Relief",
    address: "give@amberlyreliefund.com",
    subject: "Families need you TODAY",
    time: "2:02 PM",
    body: [
      "Dear friend,",
      "Hundreds of families lost everything in last night's flood. Every minute counts.",
      "To help fastest, please donate with gift cards or cryptocurrency only.",
      { label: "Give now", url: "amberlyreliefund.com/give" },
    ],
    isPhish: true,
    clues: [
      { part: "address", why: 'Read it slowly: "reliefund". It\'s even spelled wrong.' },
      { quote: "Every minute counts", why: "It uses your kindness to rush you." },
      {
        quote: "donate with gift cards or cryptocurrency only",
        why: "Real charities take ordinary payments. These can't be traced or reversed.",
      },
    ],
    lesson:
      "Scammers move fast after a disaster. Look up a charity you know, and give on its own site.",
  },
  {
    channel: "email",
    from: "Thistle Mobile",
    address: "refunds@thistlemobile-refunds.com",
    subject: "You're owed $38.60",
    time: "4:47 PM",
    body: [
      "Hi Sam,",
      "Good news! We charged you too much last year, and we'd like to give you $38.60 back.",
      "Enter your card details and we'll send it today.",
      { label: "Get my refund", url: "thistlemobile-refunds.com/claim" },
    ],
    isPhish: true,
    clues: [
      { part: "address", why: "Thistle writes from thistlemobile.com." },
      {
        quote: "Enter your card details",
        why: "They already have a way to charge you, so they have a way to pay you back.",
      },
      {
        quote: "thistlemobile-refunds.com/claim",
        why: "It's another domain that only starts like theirs.",
      },
    ],
    lesson: "Good news can be bait too. A real refund just turns up on your bill.",
  },
];
