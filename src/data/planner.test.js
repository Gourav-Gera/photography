import test from "node:test";
import assert from "node:assert/strict";
import { getPackage } from "./packages.js";
import { eventTypes } from "./services.js";
import {
  OTHER_PLACE,
  defaultPlan,
  extras,
  functions,
  planSummary,
  planToEnquiry,
  quotePlan,
  readPlan,
} from "./planner.js";

const plan = (changes) => ({ ...defaultPlan, ...changes });
const packageId = (changes) => quotePlan(plan(changes)).package?.id;

test("every choice maps to an event type in the enquiry form", () => {
  for (const { id, eventType } of [...functions, ...extras]) {
    assert.ok(eventTypes.includes(eventType), id);
  }
  assert.ok(eventTypes.includes(planToEnquiry(plan({ place: "Delhi" })).event_type));
});

test("suggests the package that fits the functions, days and place", () => {
  assert.equal(packageId({ functions: ["roka"] }), "intimate");
  assert.equal(packageId({ functions: ["birthday"], place: "Delhi" }), "intimate");
  assert.equal(packageId({ functions: ["wedding"] }), "signature");
  assert.equal(packageId({ functions: ["roka", "pre-wedding"] }), "signature");
  assert.equal(packageId({ functions: ["wedding"], days: 1 }), "odyssey");
  assert.equal(packageId({ functions: ["wedding"], place: "Rajasthan" }), "odyssey");
  assert.equal(packageId({ functions: ["wedding"], place: OTHER_PLACE }), "odyssey");
});

test("shows the price from packages.js and everything up to the chosen level", () => {
  const signature = getPackage("signature");
  for (const level of [0, 1, 2]) {
    const quote = quotePlan(plan({ level }));
    assert.equal(quote.option.price, signature.options[level].price);
    assert.deepEqual(
      quote.includes,
      signature.options.slice(0, level + 1).flatMap((o) => o.includes)
    );
  }
});

test("gives no price for work that is quoted individually", () => {
  for (const changes of [
    { functions: ["haldi", "mehndi"] },
    { functions: [], extras: ["reels"] },
    { functions: ["haldi"], days: 1 },
    { functions: ["birthday"], days: 1 },
  ]) {
    const quote = quotePlan(plan(changes));
    assert.equal(quote.package, null);
    assert.equal(quote.empty, false);
    assert.doesNotMatch(planSummary(plan(changes)), /₹/);
  }
  assert.equal(quotePlan(plan({ functions: [] })).empty, true);
});

test("says what the starting price does not include", () => {
  const separate = (changes) => quotePlan(plan(changes)).separate;
  assert.deepEqual(separate({}), []);
  assert.deepEqual(separate({ functions: ["wedding", "haldi"], extras: ["drone"] }), ["Haldi", "Drone"]);
  // The multi-day package covers haldi, and has a drone pilot from the video level up
  assert.deepEqual(separate({ functions: ["wedding", "haldi"], extras: ["drone"], days: 1 }), []);
  assert.deepEqual(separate({ extras: ["drone"], days: 1, level: 0 }), ["Drone"]);
  assert.deepEqual(separate({ functions: ["wedding", "pre-wedding"] }), ["Pre-wedding shoot"]);
  assert.deepEqual(separate({ days: 3, place: "Punjab" }), ["Days after the third", "Travel and stay"]);
});

test("writes the plan as a message for WhatsApp and the form", () => {
  const full = plan({
    functions: ["wedding", "haldi"],
    extras: ["reels"],
    days: 1,
    place: "Karnal",
    date: "2999-02-14",
  });
  const { price } = getPackage("odyssey").options[1];
  assert.deepEqual(planToEnquiry(full), {
    event_type: "Wedding",
    event_date: "2999-02-14",
    message: [
      "Functions: Wedding and Haldi",
      "Extras: Reels",
      "Coverage: Photos + video, 2 days",
      `Package: The Odyssey, from ${price}`,
      "Place: Karnal",
      "Date: 14 February 2999",
    ].join("\n"),
  });
});

test("leaves out a date that has passed", () => {
  const old = plan({ date: "2020-01-01" });
  assert.equal(planToEnquiry(old).event_date, "");
  assert.doesNotMatch(planSummary(old), /Date/);
});

test("reads the form and ignores values that are not offered", () => {
  const data = new FormData();
  data.append("functions", "roka");
  data.append("functions", "haldi");
  data.append("days", "2");
  data.append("level", "9");
  assert.deepEqual(readPlan(data), {
    functions: ["roka", "haldi"],
    extras: [],
    days: 2,
    level: defaultPlan.level,
    place: defaultPlan.place,
    date: "",
  });
});
