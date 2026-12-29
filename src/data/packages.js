// Starting prices. The pricing cards and the FAQ both read from here, so change
// a price in this file only. Each package can be booked at three levels, and
// each level includes everything in the one before it.
const levels = ["Photos", "Photos + video", "Photos + video + album"];

const withLevels = (...options) =>
  options.map((option, i) => ({ name: levels[i], ...option }));

export const packages = [
  {
    id: "intimate",
    name: "The Intimate",
    tagline: "Roka · Birthday · Small Function",
    options: withLevels(
      {
        price: "₹15,000",
        includes: [
          "1 Photographer · 4 hours",
          "200+ edited photographs",
          "30-second highlight reel",
          "Online private gallery",
        ],
      },
      { price: "₹22,000", includes: ["1 Videographer", "Edited video of your function"] },
      { price: "₹28,000", includes: ["Printed photo album"] }
    ),
  },
  {
    id: "signature",
    name: "The Signature",
    featured: true,
    tagline: "Wedding · Pre-Wedding",
    options: withLevels(
      {
        price: "₹32,000",
        includes: ["2 Photographers", "Full-day coverage", "500+ edited photographs"],
      },
      { price: "₹48,000", includes: ["1 Cinematographer", "3–5 min cinematic film"] },
      { price: "₹55,000", includes: ["Private hand-bound album (60 pgs)"] }
    ),
  },
  {
    id: "odyssey",
    name: "The Odyssey",
    tagline: "Destination · Multi-day",
    options: withLevels(
      {
        price: "₹75,000",
        includes: ["Up to 3 days coverage", "800+ edited photographs"],
      },
      {
        price: "₹1,10,000",
        includes: ["4-person crew + drone pilot", "7–10 min feature film + teaser"],
      },
      { price: "₹1,25,000", includes: ["Two premium albums + USB keepsake"] }
    ),
  },
];

export const getPackage = (id) => packages.find((p) => p.id === id);
