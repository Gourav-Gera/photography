// Single source of truth for business details. Navbar, Contact, Footer, the
// call/WhatsApp buttons and the SEO tags all read from here.
export const site = {
  name: "Gera Films",
  // Names the studio uses on YouTube and on its older films. People still search
  // for these, so they appear in the page text and in the structured data.
  alsoKnownAs: "Pankaj Photography",
  alternateNames: ["Gera Films Ladwa", "Pankaj Photography Ladwa", "Pankaj Gera Photography"],
  url: "https://www.gerafilms.shop",
  phone: "+917206875837",
  phoneDisplay: "+91 72068 75837",
  whatsapp: "917206875837",
  email: "geraphotography5@gmail.com",
  instagram: "https://www.instagram.com/gera_films_ladwa/",
  instagramHandle: "@gera_films_ladwa",
  youtube: "https://www.youtube.com/@pankajgeraphotography1934",
  founded: "2017",
  address: {
    street: "12, Indri Road",
    city: "Ladwa",
    district: "Kurukshetra",
    state: "Haryana",
    pin: "136132",
  },
  areas: [
    "Ladwa",
    "Kurukshetra",
    "Thanesar",
    "Shahabad",
    "Pehowa",
    "Indri",
    "Radaur",
    "Karnal",
    "Yamunanagar",
    "Ambala",
  ],
};

const { street, city, district, state, pin } = site.address;

export const fullAddress = `${street}, ${city}, ${district}, ${state} ${pin}`;

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.name}, ${fullAddress}`
)}`;

export const whatsappUrl = (
  text = "Hi Gera Films! I'd like to enquire about a shoot."
) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
