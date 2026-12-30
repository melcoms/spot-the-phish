import type { Day } from "../message.ts";

export const day: Day = [
  {
    channel: "email",
    from: "Priya Raman",
    address: "priya@tidewickfurnlture.com",
    subject: "Your new laptop",
    time: "8:21 AM",
    body: [
      "Hi Sam,",
      "Your new laptop is ready. To move your files over, I need you to sign in once here:",
      { label: "Start the move", url: "tidewickfurnlture.com/move" },
      "Come and find me at the desk under the broken clock if you get stuck.",
      "Priya",
    ],
    isPhish: true,
    clues: [
      {
        part: "address",
        why: 'It says "furnlture", with an l where the i should be. In a small font, you\'d never see it.',
      },
      {
        quote: "I need you to sign in once here",
        why: "The real Priya would never need you to do this from an email.",
      },
      { quote: "tidewickfurnlture.com/move", why: "The same l is hiding here too." },
    ],
    lesson:
      "They read an old email first, so they know about the clock. Knowing a detail doesn't prove who you are.",
  },
  {
    channel: "email",
    from: "Priya Raman",
    address: "priya@tidewickfurniture.com",
    subject: "Laptop day is Friday",
    time: "10:35 AM",
    body: [
      "Hi Sam,",
      "Your new laptop came in. Bring the old one to my desk on Friday after lunch, and I'll move everything while you have coffee.",
      "Priya",
    ],
    isPhish: false,
    lesson: "There's no link, and it happens in person. This one is really her.",
  },
  {
    channel: "text",
    from: "Theo",
    address: "(555) 555-0138",
    time: "1:11 PM",
    body: ["you still owe me 12 bucks for the noodles i said were my treat. kidding. unless??"],
    isPhish: false,
    lesson: "Money comes up, but it's Theo's own number and an obvious joke.",
  },
  {
    channel: "email",
    from: "Dashwren",
    address: "track@dashwren.com",
    subject: "Confirm your address",
    time: "2:29 PM",
    body: [
      "Hi Sam,",
      "We can't read the label on your parcel. Please confirm your address, so that we can deliver it tomorrow.",
      { label: "Confirm my address", url: "dashwren.com.parcel-confirm-now.com/sam" },
      "Dashwren",
    ],
    isPhish: true,
    clues: [
      {
        quote: "dashwren.com.parcel-confirm-now.com/sam",
        why: "Read a link from the first slash back to the left. The domain is parcel-confirm-now.com, and the rest is decoration.",
      },
    ],
    lesson:
      "The sender's address was right, because it can be faked. Always check where the link goes as well.",
  },
  {
    channel: "email",
    from: "Account Review",
    address: "notice@account-review-desk.com",
    subject: "Unusual sign-in from another country",
    time: "5:55 PM",
    body: [
      "Hello user,",
      "Somebody signed in to your account from a new device. If this wasn't you, secure your account now.",
      { label: "Secure my account", url: "account-review-desk.com/secure" },
    ],
    isPhish: true,
    clues: [
      { part: "address", why: "Whose account? It never says, because it doesn't know." },
      { quote: "Hello user", why: "A company that you have an account with knows your name." },
      { quote: "account-review-desk.com/secure", why: "It doesn't belong to any company you use." },
    ],
    lesson:
      "Real warnings like this do exist. Don't use the link. Open the app or site yourself and look there.",
  },
];
