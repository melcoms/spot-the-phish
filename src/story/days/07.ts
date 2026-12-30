import type { Day } from "../message.ts";

export const day: Day = [
  {
    channel: "email",
    from: "Ben Lindqvist (via FileCourier)",
    address: "share@filecourier-share.com",
    subject: 'Ben shared "Salaries 2027" with you',
    time: "8:58 AM",
    body: [
      "Ben Lindqvist has shared a file with you.",
      "Salaries 2027.xlsx",
      { label: "Open the file", url: "filecourier-share.com/tidewick/signin" },
      "Sign in with your work email and password to view it.",
    ],
    isPhish: true,
    clues: [
      { part: "address", why: "Tidewick doesn't use FileCourier, and it isn't Ben's address." },
      {
        part: "subject",
        why: "It makes you curious. Would Ben really have that file, and send it to you?",
      },
      {
        quote: "filecourier-share.com/tidewick/signin",
        why: 'Putting "tidewick" after the slash is free. The domain is what comes before it.',
      },
      {
        quote: "Sign in with your work email and password",
        why: "Your work password only belongs on work pages.",
      },
    ],
    lesson: "Curiosity works as well as fear. If a coworker shares something odd, ask them.",
  },
  {
    channel: "email",
    from: "Priya Raman",
    address: "priya@tidewickfurniture.com",
    subject: "About the salary file",
    time: "9:40 AM",
    body: [
      "Hi all,",
      "Ben didn't share a salary file. He'd like you to know that his own salary isn't worth opening a file for.",
      "If you signed in on that page, change your password now and then come to see me. You're not in trouble.",
      "Priya",
    ],
    isPhish: false,
    lesson:
      "She doesn't send a link for changing your password. She trusts you to do it the usual way.",
  },
  {
    channel: "text",
    from: "Thistle Mobile",
    address: "55530",
    time: "12:17 PM",
    body: [
      "Your Thistle sign-in code is 771 204. It works for 10 minutes. Never share it with anyone, including us.",
    ],
    isPhish: false,
    lesson:
      "You were just signing in to the Thistle app, so you expected this. A code nobody should see but you.",
  },
  {
    channel: "text",
    from: "Thistle Mobile",
    address: "+1 (555) 555-0155",
    time: "12:24 PM",
    body: [
      "Thistle: someone is trying to move your number to another phone. If this isn't you, reply with the code we just sent you to stop it.",
    ],
    isPhish: true,
    clues: [
      {
        part: "address",
        why: "Thistle texts from 55530. The real code came from there seven minutes ago.",
      },
      {
        quote: "someone is trying to move your number",
        why: "That's true, in a way. The one doing it is the one texting you.",
      },
      {
        quote: "reply with the code we just sent you",
        why: "The code is the last thing they need. The real text said never to share it.",
      },
    ],
    lesson: "Nobody needs your code to stop something. They only need it to start something.",
  },
  {
    channel: "email",
    from: "Marta Osei",
    address: "marta@tidewickfurniture.com",
    subject: "Lunch is on me tomorrow",
    time: "3:33 PM",
    body: [
      "Hi all,",
      "We finished the big order a day early, so lunch is on me. I've already ordered. Just tell me today if there's something you can't eat.",
      "Marta",
    ],
    isPhish: false,
    lesson:
      "Compare it with the gift card email. This one gives something, asks for nothing, and comes from her address.",
  },
];
