import { isValidEventDate } from "../../lib/inquiryRules.js";
import { getPackage } from "./packages.js";
import { joinNames, site } from "./site.js";

// Choices for the planner on the home page. A visitor starts from one of the
// studio's packages, changes anything and adds a budget. `eventType` must be one
// of eventTypes in services.js.
export const functions = [
  { id: "roka", label: "Roka / Engagement", eventType: "Roka / Small Function" },
  { id: "haldi", label: "Haldi", eventType: "Haldi / Mehndi" },
  { id: "mehndi", label: "Mehndi", eventType: "Haldi / Mehndi" },
  { id: "sangeet", label: "Sangeet", eventType: "Haldi / Mehndi" },
  { id: "wedding", label: "Wedding", eventType: "Wedding" },
  { id: "reception", label: "Reception", eventType: "Wedding" },
  { id: "pre-wedding", label: "Pre-wedding", eventType: "Pre-Wedding" },
  { id: "birthday", label: "Birthday / Party", eventType: "Birthday / Party" },
];

export const dayOptions = ["1 day", "2 days", "3 days", "More than 3 days"];

export const photoOptions = [
  { id: "candid", label: "Candid photos" },
  { id: "family", label: "Family and stage photos" },
  { id: "couple", label: "Couple portraits" },
];

export const videoOptions = [
  { id: "complete", label: "Complete video", eventType: "Video / Cinematic Shoot" },
  { id: "highlight", label: "Short highlight film", eventType: "Video / Cinematic Shoot" },
  { id: "reels", label: "Reels", eventType: "Reels Shoot" },
  { id: "drone", label: "Drone", eventType: "Drone Shoot" },
];

export const extras = [
  { id: "album", label: "Printed album" },
  { id: "usb", label: "USB copy" },
  { id: "makeup", label: "Bridal make-up", eventType: "Bridal Makeup / Parlour" },
];

export const OTHER_PLACE = "Another place";
export const BUDGET_MAX_LENGTH = 30;

const groups = { functions, photos: photoOptions, video: videoOptions, extras };

// The plan for a package, keeping the place, date and budget already given.
export const startPlan = (base, { place, date, budget } = {}) => ({
  base,
  ...getPackage(base).plan,
  place: place ?? site.address.city,
  date: date ?? "",
  budget: budget ?? "",
});

export const defaultPlan = startPlan("signature");

const pick = (group, plan) => groups[group].filter(({ id }) => plan[group].includes(id));

export const isEmpty = (plan) => Object.keys(groups).every((group) => plan[group].length === 0);

// True when the visitor has changed what the package normally includes.
export function isEdited(plan) {
  const usual = getPackage(plan.base).plan;
  return (
    plan.days !== usual.days ||
    Object.keys(groups).some(
      (group) =>
        plan[group].length !== usual[group].length ||
        plan[group].some((id) => !usual[group].includes(id))
    )
  );
}

// Writes plain numbers the Indian way and leaves "1.5 lakh" or "50k" as typed.
export function formatBudget(value) {
  const text = value.replace(/\s+/g, " ").trim().slice(0, BUDGET_MAX_LENGTH);
  if (!/^(₹|rs\.?)? ?\d[\d, ]*(\/-)?$/i.test(text)) return text;
  return `₹${Number(text.replace(/\D/g, "")).toLocaleString("en-IN")}`;
}

const formatDate = (value) =>
  new Date(`${value}T00:00:00Z`).toLocaleDateString("en-IN", {
    timeZone: "UTC",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

// The plan as labelled lines, for the summary on the page and for messages.
export function planLines(plan) {
  const names = (group) => {
    const labels = pick(group, plan).map(({ id, label }) =>
      id === "complete" && plan.functions.includes("wedding")
        ? "Complete wedding video (3–4 hours)"
        : label
    );
    return labels.length > 1 ? joinNames(labels) : labels[0];
  };
  return [
    ["Functions", names("functions")],
    ["Days", dayOptions[plan.days]],
    ["Photos", names("photos")],
    ["Video", names("video")],
    ["Album and extras", names("extras")],
    ["Place", plan.place],
    ["Date", isValidEventDate(plan.date) && formatDate(plan.date)],
    ["Budget", formatBudget(plan.budget)],
  ]
    .filter(([, value]) => value)
    .map(([label, value]) => ({ label, value }));
}

export const planSummary = (plan) =>
  [
    `Plan: ${getPackage(plan.base).name}${isEdited(plan) ? ", with my changes" : ""}`,
    ...planLines(plan).map(({ label, value }) => `${label}: ${value}`),
  ].join("\n");

// Values for the enquiry form fields.
export function planToEnquiry(plan) {
  const wedding = plan.functions.includes("wedding");
  const far = !site.areas.includes(plan.place);
  const first = Object.keys(groups)
    .flatMap((group) => pick(group, plan))
    .find((choice) => choice.eventType);
  const eventType = wedding
    ? far
      ? "Destination Wedding"
      : "Wedding"
    : first?.eventType ?? "Other";
  return {
    event_type: eventType,
    event_date: isValidEventDate(plan.date) ? plan.date : "",
    message: planSummary(plan),
  };
}

// Reads the planner's form. Only known choices get through.
export function readPlan(data) {
  const choices = (group) => {
    const chosen = data.getAll(group);
    return groups[group].map(({ id }) => id).filter((id) => chosen.includes(id));
  };
  const base = getPackage(data.get("base")) ? data.get("base") : defaultPlan.base;
  const days = Number(data.get("days") ?? 0);
  return {
    base,
    functions: choices("functions"),
    days: days in dayOptions ? days : 0,
    photos: choices("photos"),
    video: choices("video"),
    extras: choices("extras"),
    place: data.get("place") || defaultPlan.place,
    date: data.get("date") || "",
    budget: data.get("budget") || "",
  };
}
