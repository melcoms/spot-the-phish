import type { Day } from "../message.ts";

export const day: Day = [
  {
    channel: "email",
    from: "Tidewick IT Support",
    address: "support@tidewickfurniture-login.com",
    subject: "Your password expires today",
    time: "8:15 AM",
    body: [
      "Your Tidewick password expires today at 5:00 PM.",
      "To keep using your email, confirm your current password on the page below.",
      { label: "Keep my password", url: "tidewickfurniture-login.com/keep" },
      "This is an automatic message. Please do not reply.",
    ],
    isPhish: true,
    clues: [
      {
        part: "address",
        why: "Everyone at work writes from tidewickfurniture.com. This only starts that way.",
      },
      { part: "subject", why: "A deadline of today leaves no time to ask." },
      {
        quote: "confirm your current password",
        why: "Priya's one rule: she never asks for your password.",
      },
      {
        quote: "tidewickfurniture-login.com/keep",
        why: "Whatever you type here goes to someone else.",
      },
    ],
    lesson: "Fake sign-in pages can look perfect. The address is the part they can't copy.",
  },
  {
    channel: "email",
    from: "Priya Raman",
    address: "priya@tidewickfurniture.com",
    subject: "Please leave your computers on tonight",
    time: "9:45 AM",
    body: [
      "Hi all,",
      "I'm installing updates tonight after 7. Save your work and leave your computer on. You don't have to click or install anything.",
      "And yes, I saw the password email that's going around. Delete it.",
      "Priya",
    ],
    isPhish: false,
    lesson:
      "Real IT work usually looks like this. They do it, and you don't have to click on anything.",
  },
  {
    channel: "email",
    from: "Corrin & Vale",
    address: "billing@corrinvale-accounts.com",
    subject: "Overdue invoice 8841, final notice",
    attachment: "Invoice_8841.pdf.exe",
    time: "11:18 AM",
    body: [
      "Good day,",
      "Our records show that invoice 8841 is still unpaid. Open the attached copy and arrange payment today, so that we don't have to involve our lawyers.",
      "Accounts, Corrin & Vale",
    ],
    isPhish: true,
    clues: [
      { part: "address", why: "You've never dealt with Corrin & Vale." },
      { part: "subject", why: "A final notice, when there was never a first one." },
      {
        part: "attachment",
        why: 'It ends in ".exe", so it\'s a program and not a document. Opening it would run it.',
      },
      {
        quote: "so that we don't have to involve our lawyers",
        why: "It scares you into opening the file.",
      },
    ],
    lesson:
      "Only the last part of a file's name counts. Don't open a file you weren't expecting just to see what it is.",
  },
  {
    channel: "text",
    from: "Theo",
    address: "(555) 555-0138",
    time: "12:03 PM",
    body: [
      "lunch saturday? that noodle place on mill street finally opened. my treat bc you got a JOB",
    ],
    isPhish: false,
    lesson: "It's Theo's number, and it's Theo being Theo.",
  },
  {
    channel: "text",
    from: "Unknown",
    address: "+1 (555) 555-0184",
    time: "4:41 PM",
    body: [
      "Hello! I'm Clara from TaskHive. We saw your resume and would like to offer you a remote job. Earn $400 a day for 1 hour of work, no experience needed.",
      "Message me on another app to start today.",
    ],
    isPhish: true,
    clues: [
      { part: "address", why: "A recruiter you never contacted, on a number you don't know." },
      {
        quote: "We saw your resume",
        why: "You just started a job. You haven't sent it to anyone.",
      },
      {
        quote: "Earn $400 a day for 1 hour of work",
        why: "If it sounds too good to be true, someone else is getting paid.",
      },
      {
        quote: "Message me on another app",
        why: "They want you somewhere with fewer protections, and no record.",
      },
    ],
    lesson:
      "These jobs pay a little at first. Then you have to put in your own money to keep going.",
  },
];
