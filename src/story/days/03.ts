import type { Day } from "../message.ts";

export const day: Day = [
  {
    channel: "email",
    from: "Marta Osei",
    address: "marta.osei.tidewick@quickpost-inbox.com",
    subject: "Are you at your desk?",
    time: "9:08 AM",
    body: [
      "Sam, I need a quick favor and I'm stuck in a meeting, so I can't talk.",
      "Please buy five $100 gift cards for a client. Scratch off the backs and send me photos of the codes. I'll pay you back today.",
      "Keep this between us, it's a surprise.",
      "Marta",
    ],
    isPhish: true,
    clues: [
      {
        part: "address",
        why: "Marta writes from tidewickfurniture.com. Anyone can make a free address with her name in it.",
      },
      { quote: "I can't talk", why: "Of course not. One call to the real Marta would end this." },
      {
        quote: "send me photos of the codes",
        why: "Codes are like cash. Once they're sent, the money is gone.",
      },
      {
        quote: "Keep this between us",
        why: "Secrecy keeps you from asking someone who would spot it.",
      },
    ],
    lesson:
      "No boss needs gift card codes by email. When it's about money, check in person or by phone.",
  },
  {
    channel: "text",
    from: "Dashwren",
    address: "55520",
    time: "10:12 AM",
    body: [
      "Dashwren: your parcel from Bramble Books arrives today between 1 and 3 PM. Nobody has to sign for it. Track it in the Dashwren app.",
    ],
    isPhish: false,
    lesson: "It's Dashwren's own number, and there's no link and no fee. You did order a book.",
  },
  {
    channel: "email",
    from: "Marta Osei",
    address: "marta@tidewickfurniture.com",
    subject: "Fake emails in my name",
    time: "11:30 AM",
    body: [
      "Hi everyone,",
      "Some of you got an email from \"me\" about gift cards. It wasn't me. If I ever need something bought, I'll walk over and ask.",
      "If you did send codes, don't be embarrassed. Tell Priya right away, because the first hour matters.",
      "Marta",
    ],
    isPhish: false,
    lesson:
      "This is the real Marta. Telling someone quickly is the best thing you can do after a mistake.",
  },
  {
    channel: "text",
    from: "City Parking",
    address: "+1 (555) 555-0171",
    time: "1:55 PM",
    body: [
      "You have an unpaid parking ticket from Mill Street. Settle it now for $4.15 to avoid a $90 fine and a court date.",
      { label: "View ticket", url: "cityparking-settle.com/ticket" },
    ],
    isPhish: true,
    clues: [
      { part: "address", why: "A city doesn't send tickets from an ordinary phone number." },
      {
        quote: "to avoid a $90 fine and a court date",
        why: "A small price now, or something scary later. That's pressure.",
      },
      { quote: "cityparking-settle.com/ticket", why: "A city would use its own official site." },
    ],
    lesson:
      "There's no plate number and no date, because it goes to everyone. Real tickets come on your windshield or in the mail.",
  },
  {
    channel: "email",
    from: "Thistle Mobile",
    address: "care@thistlemobile.com",
    subject: "Your plan renews on January 5",
    time: "4:20 PM",
    body: [
      "Hi Sam,",
      "Your Thistle 20 plan renews on January 5 for $20, the same as last month.",
      "If you want to change something, open the Thistle app or call the number on the back of your SIM card.",
      "Thistle Mobile",
    ],
    isPhish: false,
    lesson:
      "The address is right, the price hasn't changed, and it lets you make contact in a way you already trust.",
  },
];
