import type { Day } from "../message.ts";

export const day: Day = [
  {
    channel: "email",
    from: "Dashwren",
    address: "track@dashwrem.com",
    subject: "We missed you today",
    time: "9:31 AM",
    body: [
      "Hi Sam,",
      "We tried to deliver your parcel at 9:12 AM, but nobody was home. Pick a new time and we'll come back.",
      { label: "Choose a new time", url: "dashwrem.com/again" },
      "Dashwren",
    ],
    isPhish: true,
    clues: [
      { part: "address", why: 'Look at the last letter. It says "dashwrem", with an m.' },
      { quote: "dashwrem.com/again", why: "The same wrong letter again." },
    ],
    lesson:
      "No threats, no fee and no mistakes in the text. Sometimes the address is the only thing that's wrong.",
  },
  {
    channel: "text",
    from: "Fernquill Bank",
    address: "55501",
    time: "10:50 AM",
    body: [
      "Fernquill: did you just spend $212.40 at Corner Hardware? Reply YES or NO. We'll never ask for your PIN or password.",
    ],
    isPhish: false,
    lesson:
      "It's the bank's own number, and it only wants a yes or a no. If you're ever unsure, call the number on your card.",
  },
  {
    channel: "text",
    from: "Fernquill Bank",
    address: "+1 (555) 555-0129",
    time: "11:04 AM",
    body: [
      "Fernquill fraud team: someone is trying to empty your account right now. Your money isn't safe where it is.",
      "Call this number at once and we'll help you move it to a safe account.",
    ],
    isPhish: true,
    clues: [
      {
        part: "address",
        why: "The bank texted from 55501 a few minutes ago. This is a different number.",
      },
      {
        quote: "someone is trying to empty your account right now",
        why: "Panic is the plan. It follows the real text so closely to seem connected.",
      },
      {
        quote: "Call this number at once",
        why: "Call the number on your card instead. This one goes to the scammer.",
      },
      {
        quote: "move it to a safe account",
        why: "There's no such thing. No bank will ever ask you to move your money to keep it safe.",
      },
    ],
    lesson:
      '"Safe account" is the most expensive lie in banking. Hang up, and call the number on your card.',
  },
  {
    channel: "email",
    from: "Ben Lindqvist",
    address: "ben@tidewickfurniture.com",
    subject: "URGENT!!! cake in the workshop",
    time: "2:15 PM",
    body: [
      "It's my birthday and there is cake. Come NOW, the finishing team has already found it.",
      "Ben",
    ],
    isPhish: false,
    lesson:
      "Yes, it's urgent and full of capitals. But it's Ben's address, and the only thing he wants is for you to eat cake.",
  },
  {
    channel: "email",
    from: "Pondlight Video",
    address: "hello@pondlightvideo.com",
    subject: "Our prices are changing",
    time: "5:00 PM",
    body: [
      "Hi Sam,",
      "From March 1, your plan will cost $9.99 a month instead of $8.99.",
      "If you're happy with that, there's nothing to do. If not, you can cancel any time under Account in the app.",
      "Pondlight Video",
    ],
    isPhish: false,
    lesson: "Bad news isn't the same as a scam. The address is right, and it doesn't rush you.",
  },
];
