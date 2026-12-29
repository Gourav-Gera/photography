import { getPackage } from "./packages.js";
import { site, fullAddress } from "./site.js";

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
    a: `We take bookings in and around ${site.areas.slice(0, -1).join(", ")} and ${site.areas.at(-1)}. We can also travel for destination weddings.`,
  },
  {
    q: "Can I book haldi, mehndi and the wedding together?",
    a: "Yes. Tell us all your function dates in one enquiry and we will prepare a single quote for photos, films, reels and bridal make-up.",
  },
  {
    q: "How much does a shoot cost?",
    a: `Small functions start from ${getPackage("intimate").price} and wedding packages from ${getPackage("signature").price}. The final price depends on the number of days, team size and what you want delivered.`,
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
