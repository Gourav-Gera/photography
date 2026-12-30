// What the studio normally does, shown in the planner as a starting point that
// visitors can change. There are no prices on the site: visitors name a budget
// and the studio replies with a quote.
// `details` is for reading only. `plan` fills the planner, and its ids are
// defined in planner.js (`days` is the position in dayOptions).
export const COMPLETE_VIDEO = "Complete wedding video, 3–4 hours";

export const packages = [
  {
    id: "intimate",
    name: "The Intimate",
    tagline: "Roka · Birthday · Small Function",
    details: [
      "1 photographer and 1 videographer",
      "4 hours",
      "200+ edited photographs",
      "Edited video of your function",
      "Printed photo album",
    ],
    plan: {
      functions: ["roka"],
      days: 0,
      photos: ["candid", "family"],
      video: ["complete", "reels"],
      extras: ["album"],
    },
  },
  {
    id: "signature",
    name: "The Signature",
    tagline: "Wedding · Pre-Wedding",
    details: [
      "2 photographers and 1 cinematographer",
      "Full day",
      "500+ edited photographs",
      COMPLETE_VIDEO,
      "Hand-bound album, 60 pages",
    ],
    plan: {
      functions: ["wedding"],
      days: 0,
      photos: ["candid", "family", "couple"],
      video: ["complete", "highlight"],
      extras: ["album"],
    },
  },
  {
    id: "odyssey",
    name: "The Odyssey",
    tagline: "Destination · Multi-day",
    details: [
      "4-person crew with a drone pilot",
      "Up to 3 days",
      "800+ edited photographs",
      COMPLETE_VIDEO,
      "Two premium albums and a USB copy",
    ],
    plan: {
      functions: ["haldi", "mehndi", "wedding"],
      days: 2,
      photos: ["candid", "family", "couple"],
      video: ["complete", "highlight", "drone"],
      extras: ["album", "usb"],
    },
  },
];

export const getPackage = (id) => packages.find((p) => p.id === id);
