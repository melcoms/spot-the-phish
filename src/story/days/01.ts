import type { Day } from "../message.ts";

export const day: Day = [
  {
    channel: "email",
    from: "Priya Raman",
    address: "priya@tidewickfurniture.com",
    subject: "Welcome to your new inbox",
    time: "8:52 AM",
    body: [
      "Hi Sam, welcome to Tidewick!",
      "Your email is all set up. If anything acts strange, come and find me. I'm at the desk under the broken clock.",
      "One rule: I will never ask for your password. Not by email, not by phone, not even as a joke.",
      "Priya",
    ],
    isPhish: false,
    lesson:
      "It comes from the company's own address and asks for nothing. That's what a normal email looks like.",
  },
  {
    channel: "text",
    from: "Dashwren",
    address: "+1 (555) 555-0147",
    time: "9:20 AM",
    body: [
      "DASHWREN: Your parcel is on hold because of an unpaid delivery fee of $1.99. Pay within 12 hours or it will be returned.",
      { label: "Pay now", url: "dashwren-fees.com/pay" },
    ],
    isPhish: true,
    clues: [
      {
        part: "address",
        why: "Dashwren texts from 55520. This is somebody's ordinary phone number.",
      },
      { quote: "Pay within 12 hours", why: "The rush is there to stop you from thinking." },
      {
        quote: "dashwren-fees.com/pay",
        why: "Dashwren's site is dashwren.com. Anyone can register a longer name with theirs in it.",
      },
    ],
    lesson: "The tiny fee isn't the point. They want the card number you type in to pay it.",
  },
  {
    channel: "email",
    from: "Fernquill Bank",
    address: "hello@fernquillbank.com",
    subject: "Your December statement is ready",
    time: "10:05 AM",
    body: [
      "Hello Sam,",
      "Your statement for December is ready. To read it, open the Fernquill app or sign in the way you always do.",
      "We don't put sign-in links in our emails, so that you never have to wonder whether one is real.",
      "Fernquill Bank",
    ],
    isPhish: false,
    lesson:
      "The address is right, and it sends you to the app instead of a link. Good banks do that.",
  },
  {
    channel: "email",
    from: "Fernquill Bank",
    address: "security@fernquill-bank.com",
    subject: "Your account has been locked",
    time: "1:37 PM",
    body: [
      "Dear customer,",
      "We noticed unusual activity and locked your account. Confirm your details in the next 24 hours, or it will be closed for good.",
      { label: "Unlock my account", url: "fernquill-bank.com/unlock" },
      "Fernquill Security Team",
    ],
    isPhish: true,
    clues: [
      {
        part: "address",
        why: "Your bank is fernquillbank.com. The hyphen makes this a different domain, with a different owner.",
      },
      { quote: "Dear customer", why: "This morning, your bank called you Sam." },
      {
        quote: "it will be closed for good",
        why: "Real banks don't close accounts by email within a day.",
      },
      {
        quote: "fernquill-bank.com/unlock",
        why: "It goes to the same fake domain that the email came from.",
      },
    ],
    lesson: "One small hyphen is all it takes. Read the address letter by letter.",
  },
  {
    channel: "text",
    from: "Nana June",
    address: "(555) 555-0112",
    time: "5:48 PM",
    body: [
      "Hello dear its Nana. How was the first day. I made too much soup again. Come and get some before Thursday or Mr Abbott next door will have it all",
    ],
    isPhish: false,
    lesson: "It's her number, and it sounds like her. The only thing at risk is the soup.",
  },
];
