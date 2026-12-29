// Photos used across the site.
// `studio()` photos are Gera Films' own work, stored in public/films/images.
// `pexels()` and `unsplash()` photos are free stock placeholders: replace them
// with real shoots by adding a file to public/films/images and using studio().
// `position` keeps the faces in view when a photo is cropped (CSS object-position).
const studio = (file, alt, position) => ({ src: `/films/images/${file}`, alt, position });

const pexels = (id, alt) => ({
  src: `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb`,
  resizable: true,
  alt,
});

const unsplash = (id, alt) => ({
  src: `https://images.unsplash.com/${id}?auto=format&fit=crop&q=70`,
  resizable: true,
  alt,
});

export const photos = {
  // Own work
  wedding: studio("wedding-highlight.webp", "Bride and groom at their wedding, photographed by Gera Films", "45% 30%"),
  rishikesh: studio("rishikesh-prewedding.webp", "Pre-wedding shoot by the river in Rishikesh by Gera Films", "86% 50%"),
  engagement: studio("engagement.webp", "Engagement portrait of a couple in soft light by Gera Films", "53% 40%"),
  preWedding: studio("masoori-prewedding.webp", "Pre-wedding shoot of a couple in the hills by Gera Films"),
  bride: studio("ladwa-marriage.webp", "Bride in traditional jewellery and bridal make-up, Ladwa wedding by Gera Films", "63% 40%"),
  firstBirthday: studio("birthday-shoot.webp", "Mother and baby at a first birthday shoot by Gera Films"),

  // Stock placeholders
  couple: pexels(8621982, "Bride and groom sharing a quiet moment at their wedding"),
  stage: pexels(19613670, "Indian bride and groom at their wedding ceremony"),
  hands: pexels(1444442, "Hands joined during an Indian wedding ritual"),
  nightCouple: unsplash("photo-1722952934661-dde241aeb591", "Bride and groom under a canopy of lights"),
  haldiBride: pexels(27960941, "Smiling bride surrounded by turmeric-covered hands at her haldi"),
  haldiCouple: pexels(33078530, "Couple laughing during their haldi ceremony"),
  haldiPetals: pexels(33508493, "Flower petals falling on a bride at her haldi"),
  mehndiBangles: pexels(34245192, "Bridal mehndi with red and gold bangles"),
  mehndiPalms: pexels(30840087, "Bride showing the mehndi design on her palms"),
  brideDetail: pexels(38380703, "Bridal lehenga, jewellery and mehndi in soft light"),
  reelGimbal: pexels(16903907, "Reel being filmed on a phone with a gimbal"),
  reelEvent: pexels(17274195, "Phone on a stabiliser recording a reel at an event"),
  aerialRiver: pexels(31841629, "Drone view of trees and a river from above"),
  aerialHills: unsplash("photo-1669307502695-d1487616609e", "Drone view over rolling hills"),
  cake: pexels(30844787, "Birthday cake with golden balloons"),
  birthdayDecor: pexels(9801096, "Birthday celebration with balloon decoration and cake"),
};

export const photoUrl = (photo, width) =>
  photo.resizable ? `${photo.src}&w=${width}` : photo.src;
