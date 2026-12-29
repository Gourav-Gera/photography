import test from "node:test";
import assert from "node:assert/strict";
import { headTags, pages } from "./seo.js";
import { photos } from "./photos.js";
import { services } from "./services.js";

test("every page has its own title and description of a sensible length", () => {
  for (const key of ["title", "description"]) {
    const values = pages.map((p) => p[key]);
    assert.equal(new Set(values).size, values.length, `duplicate ${key}`);
  }
  for (const { path, title, description } of pages) {
    assert.ok(title.length <= 65, `${path} title is ${title.length} characters`);
    assert.ok(
      description.length >= 70 && description.length <= 160,
      `${path} description is ${description.length} characters`
    );
  }
});

test("every page has one canonical link to its own address", () => {
  for (const page of pages) {
    const links = headTags(page).match(/rel="canonical" href="[^"]*"/g);
    assert.deepEqual(links, [
      `rel="canonical" href="https://www.gerafilms.shop${page.path}"`,
    ]);
  }
});

test("photos are our own work and describe themselves", () => {
  for (const [name, { src, alt }] of Object.entries(photos)) {
    assert.match(src, /^(\/films\/images\/|https:\/\/i\.ytimg\.com\/vi\/)/, name);
    assert.ok(alt, `${name} needs alt text`);
  }
});

test("every service has photos and planning tips", () => {
  for (const { id, images, tips } of services) {
    assert.ok(images.length > 0 && images.every(Boolean), `${id} photos`);
    assert.equal(tips.length, 3, `${id} tips`);
  }
});

test("structured data has no ratings or reviews, because we have none to show", () => {
  assert.doesNotMatch(JSON.stringify(pages), /aggregateRating|"Review"/);
});
