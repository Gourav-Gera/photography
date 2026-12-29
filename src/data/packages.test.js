import test from "node:test";
import assert from "node:assert/strict";
import { getPackage, packages } from "./packages.js";
import { faqs } from "./faqs.js";

const toNumber = (price) => Number(price.replace(/[₹,]/g, ""));

test("every price is a rupee amount in Indian number format", () => {
  for (const { price } of packages.flatMap((p) => p.options)) {
    assert.equal(price, `₹${toNumber(price).toLocaleString("en-IN")}`);
  }
});

test("every package has a price for photos, with video, and with video and album", () => {
  for (const { id, options } of packages) {
    assert.deepEqual(
      options.map((o) => o.name),
      ["Photos", "Photos + video", "Photos + video + album"],
      id
    );
    assert.ok(options.every((o) => o.includes.length > 0), id);
  }
});

test("wedding packages with video include the complete wedding video", () => {
  for (const id of ["signature", "odyssey"]) {
    const [photos, video] = getPackage(id).options;
    assert.ok(video.includes.includes("Complete wedding video"), id);
    assert.ok(!photos.includes.includes("Complete wedding video"), id);
  }
});

test("each level costs more than the one before it", () => {
  for (const { id, options } of packages) {
    const [photos, video, album] = options.map((o) => toNumber(o.price));
    assert.ok(photos < video && video < album, id);
  }
});

test("packages are listed from lowest to highest price at every level", () => {
  for (const level of [0, 1, 2]) {
    const prices = packages.map((p) => toNumber(p.options[level].price));
    assert.deepEqual(prices, [...prices].sort((a, b) => a - b));
  }
});

test("the cost FAQ quotes the same starting prices as the packages", () => {
  const { a } = faqs.find((f) => f.q === "How much does a shoot cost?");
  assert.deepEqual(
    a.match(/₹[\d,]*\d/g),
    ["intimate", "signature"].flatMap((id) => getPackage(id).options.map((o) => o.price))
  );
});
