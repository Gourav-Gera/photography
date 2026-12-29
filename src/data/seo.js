import { site } from "./site.js";
import { services } from "./services.js";
import { faqs } from "./faqs.js";
import { packages } from "./packages.js";
import { photos } from "./photos.js";

const businessId = `${site.url}/#business`;
const ogImage = `${site.url}/og-image.jpg`;

// Images for the sitemap: only files hosted on this site.
const ownImages = (list) =>
  list.filter((p) => p.src.startsWith("/")).map((p) => site.url + p.src);

const business = {
  "@type": "LocalBusiness",
  "@id": businessId,
  name: site.name,
  alternateName: site.alternateNames,
  description:
    "Wedding photography, video, albums, reels and bridal make-up studio in Ladwa, Kurukshetra.",
  url: `${site.url}/`,
  image: ogImage,
  telephone: site.phone,
  email: site.email,
  foundingDate: site.founded,
  priceRange: `From ${packages[0].options[0].price}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.pin,
    addressCountry: "IN",
  },
  areaServed: [
    ...site.areas.map((name) => ({ "@type": "City", name })),
    ...site.travelAreas.map(({ name, type }) => ({ "@type": type, name })),
  ],
  sameAs: [site.instagram, site.youtube],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: s.title,
        url: `${site.url}/service/${s.id}`,
      },
    })),
  },
};

export const homeSeo = {
  path: "/",
  title: "Gera Films Ladwa | Wedding Photography Studio, Kurukshetra",
  description: `${site.name}, also known as ${site.alsoKnownAs}, is a studio in Ladwa, Kurukshetra for wedding, haldi, birthday and pre-wedding photos, films and reels.`,
  images: ownImages(Object.values(photos)),
  jsonLd: [
    business,
    {
      "@type": "WebSite",
      name: site.name,
      alternateName: site.alternateNames,
      url: `${site.url}/`,
      publisher: { "@id": businessId },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

export const serviceSeo = (service) => ({
  path: `/service/${service.id}`,
  title: `${service.seoTitle} | ${site.name}`,
  description: service.seoDesc,
  images: ownImages(service.images),
  // Made from the cover photo by scripts/share-images.js
  shareImage: `${site.url}/og/${service.id}.jpg`,
  jsonLd: [
    {
      "@type": "Service",
      name: service.title,
      description: service.seoDesc,
      url: `${site.url}/service/${service.id}`,
      areaServed: business.areaServed,
      provider: {
        "@type": "LocalBusiness",
        "@id": businessId,
        name: site.name,
        telephone: site.phone,
        image: ogImage,
        address: business.address,
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: service.title },
      ],
    },
  ],
});

export const notFoundSeo = {
  path: null,
  title: `Page not found | ${site.name}`,
  description: "This page does not exist.",
  noindex: true,
  jsonLd: [],
};

export const privacySeo = {
  path: "/privacy",
  title: `Privacy Policy | ${site.name}`,
  description: `How ${site.name}, Ladwa uses the name, phone number and event details you share in the enquiry form, and how to have them deleted.`,
  images: [],
  jsonLd: [],
};

export const pages = [homeSeo, ...services.map(serviceSeo), privacySeo];

const escapeHtml = (value) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// Head markup for one page. `data-seo` marks the tags useSeo() swaps when the
// visitor moves between pages in the browser.
export function headTags({ path, title, description, noindex, jsonLd, shareImage = ogImage }) {
  const meta = (attr, key, content) =>
    `<meta data-seo ${attr}="${key}" content="${escapeHtml(content)}" />`;
  const url = path && site.url + path;

  return [
    `<title>${escapeHtml(title)}</title>`,
    meta("name", "description", description),
    noindex && meta("name", "robots", "noindex"),
    url && `<link data-seo rel="canonical" href="${url}" />`,
    url && meta("property", "og:url", url),
    meta("property", "og:type", "website"),
    meta("property", "og:site_name", site.name),
    meta("property", "og:locale", "en_IN"),
    meta("property", "og:title", title),
    meta("property", "og:description", description),
    meta("property", "og:image", shareImage),
    meta("property", "og:image:width", "1200"),
    meta("property", "og:image:height", "630"),
    meta("name", "twitter:card", "summary_large_image"),
    jsonLd.length > 0 &&
      `<script data-seo type="application/ld+json">${JSON.stringify({
        "@context": "https://schema.org",
        "@graph": jsonLd,
      }).replace(/</g, "\\u003c")}</script>`,
  ]
    .filter(Boolean)
    .join("\n    ");
}
