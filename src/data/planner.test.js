import test from "node:test";
import assert from "node:assert/strict";
import { faqs } from "./faqs.js";
import { homeSeo } from "./seo.js";
import { eventTypes } from "./services.js";
import {
  OTHER_PLACE,
  dayOptions,
  defaultPlan,
  extras,
  formatBudget,
  functions,
  isEdited,
  isEmpty,
  photoOptions,
  planLines,
  planSummary,
  planToEnquiry,
  readPlan,
  resetPlan,
  videoOptions,
} from "./planner.js";

const plan = (changes) => ({ ...defaultPlan, ...changes });
const nothing = { functions: [], photos: [], video: [], extras: [] };
const eventType = (changes) => planToEnquiry(plan(changes)).event_type;

test("every choice maps to an event type in the enquiry form", () => {
  for (const { id, eventType: type } of [...functions, ...videoOptions, ...extras]) {
    if (type) assert.ok(eventTypes.includes(type), id);
  }
  assert.ok(functions.every((f) => f.eventType));
});

test("chooses the event type that describes the plan best", () => {
  assert.equal(eventType({ functions: ["roka", "wedding"] }), "Wedding");
  assert.equal(eventType({ place: "Rajasthan" }), "Destination Wedding");
  assert.equal(eventType({ place: OTHER_PLACE }), "Destination Wedding");
  assert.equal(eventType({ functions: ["birthday"], place: "Delhi" }), "Birthday / Party");
  assert.equal(eventType({ ...nothing, video: ["reels"] }), "Reels Shoot");
  assert.equal(eventType({ ...nothing, extras: ["bridal"] }), "Wedding");
  assert.equal(eventType({ ...nothing, photos: ["candid"] }), "Other");
  for (const type of ["Destination Wedding", "Other"]) assert.ok(eventTypes.includes(type));
});

test("starts with choices that exist, including the complete wedding video", () => {
  const options = { functions, photos: photoOptions, video: videoOptions, extras };
  for (const [group, list] of Object.entries(options)) {
    const known = list.map((o) => o.id);
    assert.ok(defaultPlan[group].length > 0, group);
    assert.ok(defaultPlan[group].every((id) => known.includes(id)), group);
  }
  assert.ok(defaultPlan.days in dayOptions);
  assert.match(planSummary(defaultPlan), /Complete wedding video \(3–4 hours\)/);
});

test("haldi, mehndi and sangeet belong to the wedding", () => {
  assert.ok(functions.every(({ id }) => !["haldi", "mehndi", "sangeet"].includes(id)));
  assert.match(planSummary(defaultPlan), /^Functions: Wedding \(haldi, mehndi, sangeet\)$/m);
  assert.doesNotMatch(planSummary(plan({ functions: ["reception"] })), /haldi/);
});

test("undoing changes keeps the place, date and budget", () => {
  const given = { place: "Karnal", date: "2999-02-14", budget: "50000" };
  assert.deepEqual(resetPlan(plan({ ...given, ...nothing, days: 2 })), plan(given));
});

test("no rupee prices are shown, because every quote is made for the client", () => {
  assert.doesNotMatch(JSON.stringify([planSummary(defaultPlan), faqs, homeSeo]), /₹|priceRange/);
});

test("knows when the visitor changed the usual plan", () => {
  assert.equal(isEdited(defaultPlan), false);
  assert.equal(isEdited(plan({ days: 1 })), true);
  assert.equal(isEdited(plan({ video: [] })), true);
  assert.equal(isEdited(plan({ extras: ["usb"] })), true);
  assert.equal(isEdited(plan({ photos: [...defaultPlan.photos].reverse() })), false);
  assert.equal(isEdited(plan({ budget: "50000", place: "Delhi" })), false);
});

test("a plan without any choice is empty", () => {
  assert.equal(isEmpty(plan(nothing)), true);
  assert.equal(isEmpty(plan({ ...nothing, extras: ["album"] })), false);
});

test("writes budgets as rupees and keeps words as typed", () => {
  for (const typed of ["150000", "1,50,000", "₹150000", "Rs. 1,50,000/-"]) {
    assert.equal(formatBudget(typed), "₹1,50,000");
  }
  assert.equal(formatBudget("1.5 lakh"), "1.5 lakh");
  assert.equal(formatBudget("50k\nto 60k"), "50k to 60k");
  assert.equal(formatBudget("  "), "");
});

test("only a wedding video is described as 3 to 4 hours long", () => {
  const video = (changes) => planLines(plan(changes)).find((l) => l.label === "Video").value;
  assert.match(video({ functions: ["wedding"] }), /Complete wedding video \(3–4 hours\)/);
  assert.match(video({ functions: ["birthday"] }), /^Complete video/);
});

test("writes the plan as a message for WhatsApp and the form", () => {
  const full = plan({
    functions: ["roka", "wedding"],
    days: 1,
    video: ["complete", "reels"],
    place: "Karnal",
    date: "2999-02-14",
    budget: "60000",
  });
  assert.deepEqual(planToEnquiry(full), {
    event_type: "Wedding",
    event_date: "2999-02-14",
    message: [
      "Functions: Roka / Engagement and Wedding (haldi, mehndi, sangeet)",
      "Days: 2 days",
      "Photos: Candid photos, Family and stage photos and Couple portraits",
      "Video: Complete wedding video (3–4 hours) and Reels",
      "Album and extras: Printed album",
      "Place: Karnal",
      "Date: 14 February 2999",
      "Budget: ₹60,000",
    ].join("\n"),
  });
});

test("leaves out what was not chosen, and a date that has passed", () => {
  const old = plan({ video: [], date: "2020-01-01" });
  assert.equal(planToEnquiry(old).event_date, "");
  assert.doesNotMatch(planSummary(old), /Video|Date|Budget/);
});

test("reads the form and ignores values that are not offered", () => {
  const data = new FormData();
  data.append("functions", "wedding");
  data.append("functions", "roka");
  data.append("functions", "unknown");
  data.append("days", "9");
  data.append("video", "complete");
  data.append("budget", "50k");
  assert.deepEqual(readPlan(data), {
    functions: ["roka", "wedding"],
    days: 0,
    photos: [],
    video: ["complete"],
    extras: [],
    place: defaultPlan.place,
    date: "",
    budget: "50k",
  });
});
