import { getPackage } from "./packages.js";
import { fullAddress, joinNames, site, travelText } from "./site.js";

const prices = (id) => {
  const [photos, video, album] = getPackage(id).options.map((o) => o.price);
  return `${photos} for photos, ${video} with video and ${album} with video and album`;
};

export const faqs = [
  {
    q: "Where is Gera Films located?",
    a: `Our studio is at ${fullAddress}. Call ${site.phoneDisplay} before you visit so someone is there to meet you.`,
  },
  {
    q: `Are ${site.name} and ${site.alsoKnownAs} the same studio?`,
    a: `Yes. ${site.name} and ${site.alsoKnownAs}, Ladwa are the same studio. Our YouTube channel is called Pankaj Gera Photography, and many of our films carry that name.`,
  },
  {
    q: "Which areas do you cover?",
    a: `We take bookings in and around ${joinNames(site.areas)}. We also travel to ${travelText}, and to other places if you ask us.`,
  },
  {
    q: "Does the price change with the location?",
    a: "Yes. The quote depends on where your functions are. Send us the city, the venue and your dates, and we will tell you the full price before you book.",
  },
  {
    q: "Do you provide video and albums as well as photos?",
    a: "Yes. Every package can be booked as photos only, photos with video, or photos with video and a printed album. Wedding packages with video include the complete wedding video as well as a short film.",
  },
  {
    q: "Can I book haldi, mehndi and the wedding together?",
    a: "Yes. Tell us all your function dates in one enquiry and we will prepare a single quote for photos, films, reels and bridal make-up.",
  },
  {
    q: "How much does a shoot cost?",
    a: `Small functions start from ${prices("intimate")}. Weddings start from ${prices("signature")}. The final price depends on the location, the number of days, the team size and what you want delivered.`,
  },
  {
    q: "Do you shoot only reels, without a full package?",
    a: "Yes. You can book a reels shoot on its own for a function, a couple shoot or your shop. Message us on WhatsApp with your idea and date.",
  },
  {
    q: "How do I check if my date is free?",
    a: "Send the enquiry form, call us or message us on WhatsApp with your date and venue. We reply within 24 hours.",
  },
];
