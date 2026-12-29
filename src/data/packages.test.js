import test from "node:test";
import assert from "node:assert/strict";
import { getPackage, packages } from "./packages.js";
import { faqs } from "./faqs.js";

const toNumber = (price) => Number(price.replace(/[₹,]/g, ""));

test("every price is a rupee amount in Indian number format", () => {
  for (const p of packages) {
    assert.equal(p.price, `₹${toNumber(p.price).toLocaleString("en-IN")}`);
  }
});

test("packages are listed from lowest to highest price", () => {
  const prices = packages.map((p) => toNumber(p.price));
  assert.deepEqual(prices, [...prices].sort((a, b) => a - b));
});

test("the cost FAQ quotes the same starting prices as the packages", () => {
  const { a } = faqs.find((f) => f.q === "How much does a shoot cost?");
  assert.deepEqual(a.match(/₹[\d,]*\d/g), [
    getPackage("intimate").price,
    getPackage("signature").price,
  ]);
});
