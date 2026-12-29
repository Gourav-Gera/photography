import { photos } from "./photos.js";

// Films on our YouTube channel. `poster` is always a frame of that same film.
// `services` lists the service pages that show it; `home` puts it on the home
// page, where the first one is shown large.
export const films = [
  {
    id: "HOiXW4F4VdQ",
    title: "Rishikesh pre-wedding",
    note: "Pre-wedding film · 2026",
    poster: photos.rishikesh,
    services: ["pre-wedding-shoots", "destination-weddings", "cinematic-films"],
    home: true,
  },
  {
    id: "z8Ii4l21NkU",
    title: "Wedding highlight",
    note: "Wedding film · 2024",
    poster: photos.wedding,
    services: ["wedding-photography", "cinematic-films"],
    home: true,
  },
  {
    id: "xdKH65gEbDI",
    title: "Engagement couple song",
    note: "Engagement film · 2026",
    poster: photos.engagement,
    services: ["birthdays-functions", "cinematic-films"],
    home: true,
  },
  {
    id: "VsgmjXKlfvw",
    title: "Ring ceremony highlight",
    note: "Ring ceremony · 2021",
    poster: photos.familyDance,
    services: ["birthdays-functions"],
    home: true,
  },
  {
    id: "CLk7vN9dH1k",
    title: "First birthday highlight",
    note: "Birthday film · 2023",
    poster: photos.birthdayParty,
    services: ["birthdays-functions"],
    home: true,
  },
  {
    id: "jvdmeoQV7YA",
    title: "Wedding story",
    note: "Wedding film",
    poster: photos.brideRed,
    services: ["wedding-photography"],
    home: true,
  },
  {
    id: "tUNBXqa2ZMU",
    title: "The bride's day",
    note: "Wedding highlight",
    poster: photos.brideReady,
    services: ["wedding-photography", "bridal-makeup-parlour"],
  },
  {
    id: "2tb_ZnBk65o",
    title: "By the water",
    note: "Pre-wedding teaser · 2023",
    poster: photos.boat,
    services: ["pre-wedding-shoots"],
  },
  {
    id: "MURgJnzpfDc",
    title: "Evening lights",
    note: "Pre-wedding film · 2021",
    poster: photos.nightCouple,
    services: ["pre-wedding-shoots"],
  },
  {
    id: "OoeIWPkYvPg",
    title: "From above",
    note: "Pre-wedding teaser with drone · 2020",
    poster: photos.drone,
    services: ["drone-cinematography"],
  },
  {
    id: "38vjX2rZrec",
    title: "Bridal look",
    note: "Reel · 2026",
    poster: photos.reelBride,
    services: ["reels-shoot", "bridal-makeup-parlour"],
    vertical: true,
  },
  {
    id: "9HU-XaCXayY",
    title: "Engagement look",
    note: "Reel · 2026",
    poster: photos.reelEngagement,
    services: ["reels-shoot"],
    vertical: true,
  },
];

export const homeFilms = films.filter((f) => f.home);

export const filmsFor = (serviceId) => films.filter((f) => f.services.includes(serviceId));
