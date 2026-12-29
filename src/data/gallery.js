import { photos } from "./photos.js";

// Our own work only. Add a haldi category once we have photos for it.
export const categories = [
  "All",
  "Wedding",
  "Engagement",
  "Pre-Wedding",
  "Birthdays & Family",
  "Drone",
];

// The first photo is shown large. With it, 9 photos fill complete rows on every
// screen size, and so do 21: keep to those totals when adding photos.
export const firstShown = 9;

export const gallery = [
  { cat: "Wedding", photo: photos.reelBride, title: "Bridal portrait" },
  { cat: "Pre-Wedding", photo: photos.nightCouple, title: "Under the evening lights" },
  { cat: "Drone", photo: photos.drone, title: "The fountain from above" },
  { cat: "Birthdays & Family", photo: photos.toddler, title: "Playtime in the park" },
  { cat: "Birthdays & Family", photo: photos.anniversary, title: "Hand in hand" },
  { cat: "Wedding", photo: photos.brideOutdoor, title: "Ready for the day" },
  { cat: "Pre-Wedding", photo: photos.doorCouple, title: "The yellow doorway" },
  { cat: "Wedding", photo: photos.veil, title: "In black and white" },
  { cat: "Wedding", photo: photos.reception, title: "Reception evening" },

  { cat: "Wedding", photo: photos.wedding, title: "Two families, one evening" },
  { cat: "Pre-Wedding", photo: photos.rishikesh, title: "By the river, Rishikesh" },
  { cat: "Wedding", photo: photos.brideRed, title: "The bride in red" },
  { cat: "Engagement", photo: photos.familyDance, title: "Ring ceremony dance" },
  { cat: "Wedding", photo: photos.bride, title: "The Ladwa bride" },
  { cat: "Pre-Wedding", photo: photos.boat, title: "Just the two of them" },
  { cat: "Birthdays & Family", photo: photos.birthdayParty, title: "First birthday party" },
  { cat: "Engagement", photo: photos.engagement, title: "Just engaged" },
  { cat: "Wedding", photo: photos.brideReady, title: "Getting ready" },
  { cat: "Engagement", photo: photos.reelEngagement, title: "The engagement look" },
  { cat: "Birthdays & Family", photo: photos.firstBirthday, title: "First year" },
  { cat: "Engagement", photo: photos.engagementBride, title: "Emeralds and a smile" },
];

// The photos of a service page with the captions the photo viewer shows.
export const withCaptions = (list, service) =>
  list.map(
    (photo) =>
      gallery.find((item) => item.photo.src === photo.src) ?? {
        photo,
        title: service.title,
        cat: "Gera Films",
      }
  );
