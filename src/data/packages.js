// Starting prices. The pricing cards and the FAQ both read from here, so change
// a price in this file only.
export const packages = [
  {
    id: "intimate",
    name: "The Intimate",
    tagline: "Roka · Birthday · Small Function",
    price: "₹15,000",
    includes: [
      "1 Photographer · 4 hours",
      "200+ edited photographs",
      "30-second highlight reel",
      "Online private gallery",
    ],
  },
  {
    id: "signature",
    name: "The Signature",
    featured: true,
    tagline: "Wedding · Pre-Wedding",
    price: "₹55,000",
    includes: [
      "2 Photographers + 1 Cinematographer",
      "Full-day coverage",
      "500+ edited photographs",
      "3–5 min cinematic film",
      "Private hand-bound album (60 pgs)",
    ],
  },
  {
    id: "odyssey",
    name: "The Odyssey",
    tagline: "Destination · Multi-day",
    price: "₹1,25,000",
    includes: [
      "4-person crew + drone pilot",
      "Up to 3 days coverage",
      "800+ edited photographs",
      "7–10 min feature film + teaser",
      "Two premium albums + USB keepsake",
    ],
  },
];

export const getPackage = (id) => packages.find((p) => p.id === id);
