import type { Day } from "../message.ts";

export const day: Day = [
  {
    channel: "email",
    from: "Pondlight Video",
    address: "hello@pondlightvideo.com",
    subject: "Your receipt for January",
    time: "7:30 AM",
    body: [
      "Hi Sam,",
      "Thanks for another month with us. We've charged $8.99 to your card ending in 4410.",
      "There's nothing you need to do. You can see or change your plan any time under Account in the app.",
      "Enjoy the show,",
      "Pondlight Video",
    ],
    isPhish: false,
    lesson: "The address is right, the amount is normal, and nothing is asked of you.",
  },
  {
    channel: "email",
    from: "Pondlight Video",
    address: "support@pondlightvideo-billing.com",
    subject: "Payment failed: your account will be deleted",
    time: "9:14 AM",
    body: [
      "Hi Sam,",
      "We couldn't process your last payment. Update your card today to keep your account and everything you've saved.",
      { label: "Update payment", url: "pondlightvideo-billing.com/card" },
      "Pondlight Video",
    ],
    isPhish: true,
    clues: [
      {
        part: "address",
        why: "Pondlight writes from pondlightvideo.com. This is another domain that starts the same way.",
      },
      { part: "subject", why: "Threatening to delete something is a way to rush you." },
      {
        quote: "We couldn't process your last payment",
        why: "You got the receipt for it two hours ago.",
      },
      {
        quote: "pondlightvideo-billing.com/card",
        why: "It's a form for your card number, on a domain that isn't theirs.",
      },
    ],
    lesson: "It even knows your name. That's easy to find out, so it proves nothing.",
  },
  {
    channel: "email",
    from: "Marta Osei",
    address: "marta@tidewickfurniture.com",
    subject: "Thursday's meeting moves to 10",
    time: "11:02 AM",
    body: [
      "Morning all,",
      "The Thursday meeting is at 10 instead of 9, because the delivery from Halden comes early. Same room.",
      "Ben, please bring the new chair. The one with four legs this time.",
      "Marta",
    ],
    isPhish: false,
    lesson: "It has the right address, and little details that only people at work would know.",
  },
  {
    channel: "text",
    from: "Unknown",
    address: "+1 (555) 555-0163",
    time: "2:26 PM",
    body: [
      "Hi Mom, I dropped my phone in the sink. This is my new number, you can delete the old one.",
      "I can't get into my bank and I have to pay a bill today. Can you send it and I'll pay you back tomorrow?",
    ],
    isPhish: true,
    clues: [
      { part: "address", why: "You don't know this number." },
      {
        quote: "Hi Mom",
        why: "You don't have children. They send this to thousands of people and hope.",
      },
      {
        quote: "This is my new number, you can delete the old one.",
        why: "It makes sure you won't call the real person to check.",
      },
      {
        quote: "I have to pay a bill today",
        why: "A new number and a sudden need for money almost always mean a scam.",
      },
    ],
    lesson: "If this ever sounds like someone you love, call them on the number you already have.",
  },
  {
    channel: "email",
    from: "Ben Lindqvist",
    address: "ben@tidewickfurniture.com",
    subject: "The cutting list, like I promised",
    attachment: "cutting-list.pdf",
    time: "3:40 PM",
    body: [
      "Sam,",
      "Here's the list we talked about at lunch. Ignore page 2, that's my shopping.",
      "Ben",
    ],
    isPhish: false,
    lesson: "You were expecting it, it's from his address, and a PDF is a normal thing to send.",
  },
];
