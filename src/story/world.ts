// The people and companies in the player's life, with their real addresses.
//
// Everything here is made up. Nobody owned these domains when the game was written, and
// `npm run check-domains` looks again.

export interface Contact {
  name: string;
  about: string;
  /** Everything they really write from. */
  addresses: string[];
}

export const CONTACTS: { title: string; people: Contact[] }[] = [
  {
    title: "Work: Tidewick Furniture",
    people: [
      { name: "Marta Osei", about: "Your boss", addresses: ["marta@tidewickfurniture.com"] },
      { name: "Priya Raman", about: "The IT desk", addresses: ["priya@tidewickfurniture.com"] },
      {
        name: "Ben Lindqvist",
        about: "Runs the workshop",
        addresses: ["ben@tidewickfurniture.com"],
      },
      { name: "Halden Timber", about: "Sells you wood", addresses: ["accounts@haldentimber.com"] },
    ],
  },
  {
    title: "Companies you use",
    people: [
      {
        name: "Fernquill Bank",
        about: "Your bank",
        addresses: ["hello@fernquillbank.com", "text from 55501"],
      },
      {
        name: "Dashwren",
        about: "Brings your parcels",
        addresses: ["track@dashwren.com", "text from 55520"],
      },
      {
        name: "Thistle Mobile",
        about: "Your phone company",
        addresses: ["care@thistlemobile.com", "text from 55530"],
      },
      {
        name: "Pondlight Video",
        about: "Films and shows",
        addresses: ["hello@pondlightvideo.com"],
      },
    ],
  },
  {
    title: "Family and friends",
    people: [
      { name: "Nana June", about: "Your grandmother", addresses: ["text from (555) 555-0112"] },
      { name: "Theo", about: "Your oldest friend", addresses: ["text from (555) 555-0138"] },
    ],
  },
];
