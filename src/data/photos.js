import { photoFiles } from "./photoFiles.js";

// Photos used across the site. Every photo here must be Gera Films' own work:
// do not add stock photos, because visitors take these as our shoots.
// To add one, list its file in scripts/optimize-images.js, run `npm run images`
// and describe it here under the same key.
const alts = {
  wedding: "Bride and groom at their wedding, photographed by Gera Films",
  rishikesh: "Pre-wedding shoot by the river in Rishikesh by Gera Films",
  engagement: "Engagement portrait of a couple in soft light by Gera Films",
  preWedding: "Pre-wedding shoot of a couple in the hills by Gera Films",
  bride: "Bride in traditional jewellery at a Ladwa wedding, photographed by Gera Films",
  firstBirthday: "Mother and baby at a first birthday shoot by Gera Films",
  reception: "Couple at their reception, with mehndi on the bride's hand, by Gera Films",
  familyDance: "Family dancing at a ring ceremony, filmed by Gera Films",
  birthdayParty: "Family with their baby at a decorated first birthday party by Gera Films",
  boat: "Couple sitting in a boat, seen from above, at a pre-wedding shoot by Gera Films",
  engagementBride: "Smiling bride-to-be with emerald jewellery at her engagement by Gera Films",
  reelBride: "Bridal look from an Instagram reel by Gera Films",
  reelEngagement: "Engagement look from an Instagram reel by Gera Films",
  drone: "Drone view of a couple in the middle of a round fountain, by Gera Films",
  anniversary: "Couple laughing and holding hands at a family celebration, by Gera Films",
  brideRed: "Bride in red with a nose ring and closed eyes, photographed by Gera Films",
  brideReady: "Bride getting ready while her dupatta is set, photographed by Gera Films",
  doorCouple: "Couple in sunglasses at a yellow doorway on a pre-wedding shoot by Gera Films",
  nightCouple: "Couple holding each other under evening lights on a pre-wedding shoot by Gera Films",
  toddler: "Laughing toddler in a park at a pre-birthday shoot by Gera Films",
  brideOutdoor: "Bride in a black and pink lehenga standing in a garden, by Gera Films",
  veil: "Black and white portrait of a smiling bride in a dupatta, by Gera Films",
};

export const photos = Object.fromEntries(
  Object.entries(alts).map(([key, alt]) => [
    key,
    // `src` is the largest full-frame copy
    { ...photoFiles[key], alt, src: photoFiles[key].full.at(-1).src },
  ])
);
