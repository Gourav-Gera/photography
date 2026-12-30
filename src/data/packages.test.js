import test from "node:test";
import assert from "node:assert/strict";
import { COMPLETE_VIDEO, getPackage, packages } from "./packages.js";
import { dayOptions, extras, functions, photoOptions, videoOptions } from "./planner.js";
import { faqs } from "./faqs.js";
import { homeSeo } from "./seo.js";

test("every package fills the planner with choices that exist", () => {
  const options = { functions, photos: photoOptions, video: videoOptions, extras };
  for (const { id, plan } of packages) {
    assert.ok(plan.days in dayOptions, id);
    for (const [group, list] of Object.entries(options)) {
      const known = list.map((o) => o.id);
      assert.ok(plan[group].length > 0, `${id} ${group}`);
      assert.ok(plan[group].every((choice) => known.includes(choice)), `${id} ${group}`);
    }
  }
});

test("wedding packages include the complete wedding video of 3 to 4 hours", () => {
  assert.match(COMPLETE_VIDEO, /3–4 hours/);
  for (const id of ["signature", "odyssey"]) {
    const { details, plan } = getPackage(id);
    assert.ok(details.includes(COMPLETE_VIDEO), id);
    assert.ok(plan.video.includes("complete"), id);
  }
});

test("no rupee prices are shown, because every quote is made for the client", () => {
  assert.doesNotMatch(JSON.stringify([packages, faqs, homeSeo]), /₹|priceRange/);
});
