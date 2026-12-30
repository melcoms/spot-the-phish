import type { Day } from "../message.ts";

export const day: Day = [
  {
    channel: "email",
    from: "Fernquill Bank",
    address: "hello@fernquillbank.com",
    subject: "Three things we'll never ask you",
    time: "9:00 AM",
    body: [
      "Hello Sam,",
      "It's Scam Awareness Week. We'll never ask for your password. We'll never ask you to move money to keep it safe. And we'll never mind if you hang up and call us back.",
      "Our number is on the back of your card.",
      "Fernquill Bank",
    ],
    isPhish: false,
    lesson: "The address is right, there are no links, and it's worth remembering word for word.",
  },
  {
    channel: "email",
    from: "Fernquill Bank",
    address: "hello@fernquiilbank.com",
    subject: "Confirm a payment of $640.00",
    time: "10:28 AM",
    body: [
      "Hello Sam,",
      "A payment of $640.00 to Lakeside Electronics is waiting for you. If you didn't make it, cancel it here:",
      { label: "Cancel payment", url: "fernquiilbank.com/cancel" },
      "Our number is on the back of your card.",
      "Fernquill Bank",
    ],
    isPhish: true,
    clues: [
      { part: "address", why: 'It says "fernquiil", with a second i instead of an l.' },
      {
        quote: "If you didn't make it, cancel it here",
        why: "There's no payment. It's invented to make you click.",
      },
      { quote: "fernquiilbank.com/cancel", why: "The same letter is wrong here." },
    ],
    lesson:
      "It copied the real email from this morning, down to the last line. If a payment worries you, look in the app.",
  },
  {
    channel: "email",
    from: "Marta Osei",
    address: "marta@tidewickfurniture.com",
    subject: "Halden's invoice is approved",
    time: "1:15 PM",
    body: [
      "Hi Sam,",
      "I've approved invoice 2041. Please pay it today the usual way, to the account we've always used.",
      "Marta",
    ],
    isPhish: false,
    lesson:
      "It's about money, and it's for today. But it's her address, an invoice you know, and an account that hasn't changed.",
  },
  {
    channel: "email",
    from: "Marta Osei",
    address: "marta@tidewickfurniture.com",
    subject: "Re: Halden's invoice is approved",
    time: "1:52 PM",
    body: [
      "Hi Sam,",
      "One change. Halden's account is under review, so pay this one to their other account instead: 5550 0184 22.",
      "I'm going into a meeting now, so please just get it done.",
      "Marta",
    ],
    isPhish: true,
    clues: [
      {
        quote: "pay this one to their other account instead",
        why: "Changed bank details, half an hour later. That's always a reason to call.",
      },
      {
        quote: "5550 0184 22",
        why: "You've seen it before. It's the account from last week's fake Halden email.",
      },
      {
        quote: "I'm going into a meeting now",
        why: "She can't be reached, right when you need to check.",
      },
    ],
    lesson:
      "The address was right this time, because someone got into Marta's mailbox. Call before you pay a new account, whoever asks.",
  },
  {
    channel: "text",
    from: "Nana June",
    address: "(555) 555-0112",
    time: "6:20 PM",
    body: [
      "Sam I got a message that my parcel is stuck and I must pay 1.99. I did not order a parcel. So I deleted it and made soup. Was that right",
    ],
    isPhish: false,
    lesson: "That was exactly right, Nana.",
  },
];
