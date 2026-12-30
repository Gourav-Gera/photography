import { isValidEventDate } from "../../lib/inquiryRules.js";
import { getPackage, packages } from "./packages.js";
import { joinNames, site } from "./site.js";

// Choices and rules for the price planner. Prices always come from packages.js.
// `pkg` is the package that suits the function on its own. Functions without one
// have no fixed price. `eventType` must be one of eventTypes in services.js.
export const functions = [
  { id: "wedding", label: "Wedding", pkg: "signature", eventType: "Wedding" },
  { id: "pre-wedding", label: "Pre-wedding", pkg: "signature", eventType: "Pre-Wedding" },
  { id: "haldi", label: "Haldi", eventType: "Haldi / Mehndi" },
  { id: "mehndi", label: "Mehndi", eventType: "Haldi / Mehndi" },
  { id: "roka", label: "Roka / Engagement", pkg: "intimate", eventType: "Roka / Small Function" },
  { id: "birthday", label: "Birthday / Party", pkg: "intimate", eventType: "Birthday / Party" },
];

export const extras = [
  { id: "reels", label: "Reels", eventType: "Reels Shoot" },
  { id: "drone", label: "Drone", eventType: "Drone Shoot" },
  { id: "makeup", label: "Bridal make-up", eventType: "Bridal Makeup / Parlour" },
];

export const dayOptions = ["1 day", "2 days", "3 days", "More than 3 days"];
export const levels = packages[0].options.map((o) => o.name);
export const OTHER_PLACE = "Another place";

export const defaultPlan = {
  functions: ["wedding"],
  extras: [],
  days: 0, // index in dayOptions
  level: 1, // index in levels
  place: site.address.city,
  date: "",
};

const pick = (list, ids) => list.filter((item) => ids.includes(item.id));
const list = (names) => (names.length > 1 ? joinNames(names) : names[0]);

// Returns what to show for a plan. `package` is null when there is no fixed
// price, and `separate` lists what the starting price does not include.
export function quotePlan(plan) {
  const chosen = pick(functions, plan.functions);
  const chosenExtras = pick(extras, plan.extras);
  const has = (id) => plan.functions.includes(id);
  const far = !site.areas.includes(plan.place);

  const base = {
    empty: chosen.length + chosenExtras.length === 0,
    package: null,
    option: null,
    includes: [],
    separate: [],
  };
  if (!chosen.some((f) => f.pkg)) return base;

  // The multi-day package is made for weddings, so other long functions have no
  // fixed price
  const multiDay = plan.days > 0;
  if (multiDay && !has("wedding")) return base;

  const id = has("wedding") && (multiDay || far)
    ? "odyssey"
    : chosen.some((f) => f.pkg === "signature")
      ? "signature"
      : "intimate";
  const pkg = getPackage(id);
  const droneIncluded = id === "odyssey" && plan.level > 0;

  return {
    ...base,
    package: pkg,
    option: pkg.options[plan.level],
    includes: pkg.options.slice(0, plan.level + 1).flatMap((o) => o.includes),
    separate: [
      // Haldi and mehndi are part of multi-day coverage, but not of one-day packages
      ...(id === "odyssey" ? [] : chosen.filter((f) => !f.pkg).map((f) => f.label)),
      // The couple shoot is on its own day, before the wedding
      ...(has("wedding") && has("pre-wedding") ? ["Pre-wedding shoot"] : []),
      ...chosenExtras.filter((e) => !(e.id === "drone" && droneIncluded)).map((e) => e.label),
      ...(plan.days === dayOptions.length - 1 ? ["Days after the third"] : []),
      ...(far ? ["Travel and stay"] : []),
    ],
  };
}

const formatDate = (value) =>
  new Date(`${value}T00:00:00Z`).toLocaleDateString("en-IN", {
    timeZone: "UTC",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

// The plan as text, for the WhatsApp message and the enquiry form.
export function planSummary(plan) {
  const quote = quotePlan(plan);
  const names = (items) => list(items.map((i) => i.label));
  const chosen = pick(functions, plan.functions);
  const chosenExtras = pick(extras, plan.extras);
  return [
    chosen.length > 0 && `Functions: ${names(chosen)}`,
    chosenExtras.length > 0 && `Extras: ${names(chosenExtras)}`,
    `Coverage: ${levels[plan.level]}, ${dayOptions[plan.days].toLowerCase()}`,
    quote.package && `Package: ${quote.package.name}, from ${quote.option.price}`,
    `Place: ${plan.place}`,
    isValidEventDate(plan.date) && `Date: ${formatDate(plan.date)}`,
  ]
    .filter(Boolean)
    .join("\n");
}

// Values for the enquiry form fields.
export function planToEnquiry(plan) {
  const first = pick(functions, plan.functions)[0] ?? pick(extras, plan.extras)[0];
  const destination = plan.functions.includes("wedding") && !site.areas.includes(plan.place);
  return {
    event_type: destination ? "Destination Wedding" : first?.eventType ?? "Other",
    event_date: isValidEventDate(plan.date) ? plan.date : "",
    message: planSummary(plan),
  };
}

// Reads the planner's form. Only known values get through.
export function readPlan(data) {
  const number = (name, options) => {
    const value = Number(data.get(name) ?? defaultPlan[name]);
    return value in options ? value : defaultPlan[name];
  };
  return {
    functions: data.getAll("functions"),
    extras: data.getAll("extras"),
    days: number("days", dayOptions),
    level: number("level", levels),
    place: data.get("place") || defaultPlan.place,
    date: data.get("date") || "",
  };
}
