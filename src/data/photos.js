// Photos used across the site. Every photo here must be Gera Films' own work:
// do not add stock photos, because visitors take these as our shoots.
// `studio()` photos are stored in public/films/images.
// `video()` and `reel()` photos are covers of videos on our YouTube channel.
// `position` keeps the faces in view when a photo is cropped (CSS object-position).
const studio = (file, alt, position) => ({ src: `/films/images/${file}`, alt, position });

const video = (id, alt, position) => ({
  src: `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,
  alt,
  position,
});

const reel = (id, alt, position) => ({
  src: `https://i.ytimg.com/vi/${id}/oardefault.jpg`,
  alt,
  position,
});

export const photos = {
  wedding: studio("wedding-highlight.webp", "Bride and groom at their wedding, photographed by Gera Films", "45% 30%"),
  rishikesh: studio("rishikesh-prewedding.webp", "Pre-wedding shoot by the river in Rishikesh by Gera Films", "86% 50%"),
  engagement: studio("engagement.webp", "Engagement portrait of a couple in soft light by Gera Films", "53% 40%"),
  preWedding: studio("masoori-prewedding.webp", "Pre-wedding shoot of a couple in the hills by Gera Films"),
  bride: studio("ladwa-marriage.webp", "Bride in traditional jewellery at a Ladwa wedding, photographed by Gera Films", "63% 40%"),
  firstBirthday: studio("birthday-shoot.webp", "Mother and baby at a first birthday shoot by Gera Films"),

  reception: video("9h-o8Wuzo70", "Couple at their reception, with mehndi on the bride's hand, by Gera Films", "55% 50%"),
  familyDance: video("VsgmjXKlfvw", "Family dancing at a ring ceremony, filmed by Gera Films", "48% 50%"),
  birthdayParty: video("CLk7vN9dH1k", "Family with their baby at a decorated first birthday party by Gera Films", "58% 50%"),
  boat: video("2tb_ZnBk65o", "Couple sitting in a boat, seen from above, at a pre-wedding shoot by Gera Films", "72% 50%"),
  engagementBride: video("3B_w8Ho4oq0", "Smiling bride-to-be with emerald jewellery at her engagement by Gera Films", "62% 50%"),

  reelBride: reel("38vjX2rZrec", "Bridal look from an Instagram reel by Gera Films", "50% 20%"),
  reelEngagement: reel("9HU-XaCXayY", "Engagement look from an Instagram reel by Gera Films", "50% 20%"),
};
