import type { Day } from "../message.ts";

export const day: Day = [
  {
    channel: "text",
    from: "Dashwren",
    address: "55520",
    time: "8:30 AM",
    body: [
      "Dashwren: your parcel needs a signature today. If you won't be home, choose a neighbor in the Dashwren app. We'll wait at the door for 2 minutes.",
    ],
    isPhish: false,
    lesson: "The number is right, and it points you to the app you already have.",
  },
  {
    channel: "text",
    from: "Unknown",
    address: "+1 (555) 555-0192",
    time: "10:44 AM",
    body: [
      "Sam dear its Nana. I am at the police station, there was a small accident with Mr Abbotts car. I need $900 for bail right away.",
      "Please dont tell your mother, she will only worry. A man will come to your door to collect it.",
    ],
    isPhish: true,
    clues: [
      { part: "address", why: "Nana's number is (555) 555-0112." },
      {
        quote: "I need $900 for bail right away",
        why: "An emergency and money in one message. Check before anything else.",
      },
      {
        quote: "Please dont tell your mother",
        why: "Being asked to keep a secret is always a warning.",
      },
      {
        quote: "A man will come to your door",
        why: "No police station sends someone to collect cash.",
      },
    ],
    lesson:
      "It even writes like her. Voices can be faked too. Hang up, and call her on her own number.",
  },
  {
    channel: "email",
    from: "Pondlight Video",
    address: "winner@pondlightvideo-prizes.com",
    subject: "Sam, you've been chosen!",
    time: "12:09 PM",
    body: [
      "Congratulations!",
      "You're one of 10 viewers who can claim a 65-inch TV. Answer 3 questions and pay only $2.95 for shipping.",
      "Hurry, 9 have already been claimed.",
      { label: "Claim my TV", url: "pondlightvideo-prizes.com/tv" },
    ],
    isPhish: true,
    clues: [
      { part: "address", why: "Pondlight writes from pondlightvideo.com." },
      { part: "subject", why: "You didn't enter anything, so you can't have won." },
      {
        quote: "pay only $2.95 for shipping",
        why: "There's no TV. It's a way to get your card number.",
      },
      { quote: "9 have already been claimed", why: "It's always 9, for everyone." },
    ],
    lesson: "You never have to pay to receive a prize.",
  },
  {
    channel: "email",
    from: "Fernquill Bank",
    address: "hello@fernquillbank.com",
    subject: "The app is getting a new look",
    time: "2:50 PM",
    body: [
      "Hello Sam,",
      "Next week the Fernquill app gets a new look. It updates by itself, and your sign-in stays the same.",
      "We're telling you now so that you don't take it for a fake.",
      "Fernquill Bank",
    ],
    isPhish: false,
    lesson: "The address is right, and there's nothing to click. Good timing, too.",
  },
  {
    channel: "email",
    from: "Marta Osei",
    address: "marta@tidewick-furniture.com",
    subject: "Tax forms for everyone",
    time: "4:36 PM",
    body: [
      "Hi Sam,",
      "The accountant needs copies of everyone's tax forms this afternoon. Please collect them and send them to me as one PDF.",
      "I'm traveling, so email is best.",
      "Marta",
    ],
    isPhish: true,
    clues: [
      { part: "address", why: "There's a hyphen in it. Marta writes from tidewickfurniture.com." },
      {
        quote: "copies of everyone's tax forms",
        why: "That's everything someone needs to steal the identities of the whole company.",
      },
      {
        quote: "I'm traveling, so email is best",
        why: "It's another way of saying: don't call to check.",
      },
    ],
    lesson: "They aren't always after money. Before you send personal papers, ask face to face.",
  },
];
