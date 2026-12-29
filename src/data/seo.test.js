import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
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

test("every service page has its own share image", () => {
  for (const { id } of services) {
    const page = pages.find((p) => p.path === `/service/${id}`);
    assert.match(headTags(page), new RegExp(`og:image" content="[^"]*/og/${id}\\.jpg"`));
    assert.ok(existsSync(new URL(`../../public/og/${id}.jpg`, import.meta.url)), id);
  }
});

test("the home page names the studio the way people search for it", () => {
  const [home] = pages;
  assert.match(home.title, /Gera Films Ladwa/);
  assert.match(home.title, /Studio/);
  assert.match(home.description, /Pankaj Photography/);
  const business = home.jsonLd.find((item) => item["@type"] === "LocalBusiness");
  assert.ok(business.alternateName.includes("Pankaj Photography Ladwa"));
});

test("structured data lists the local towns and the places we travel to", () => {
  const listed = pages
    .flatMap((p) => p.jsonLd)
    .filter((item) => ["LocalBusiness", "Service"].includes(item["@type"]));
  assert.equal(listed.length, services.length + 1);
  for (const { areaServed } of listed) {
    const names = areaServed.map((a) => a.name);
    for (const place of ["Ladwa", "Delhi", "Rajasthan","Himachal Pradesh", "Punjab"]) {
      assert.ok(names.includes(place), place);
    }
    assert.equal(areaServed.find((a) => a.name === "Punjab")["@type"], "State");
  }
});

test("photos are stored on our site and describe themselves", () => {
  for (const [name, { full, portrait, portraitAvif, alt }] of Object.entries(photos)) {
    assert.ok(alt, `${name} needs alt text`);
    for (const { src } of [...full, ...portrait, ...portraitAvif]) {
      assert.match(src, /^\/films\/images\//, name);
      assert.ok(existsSync(new URL(`../../public${src}`, import.meta.url)), `${src} is missing`);
    }
  }
});

test("every photo has a copy small enough for a phone", () => {
  for (const [name, { full, portrait }] of Object.entries(photos)) {
    assert.ok(portrait[0].width <= 360, `${name} portrait`);
    assert.ok(full[0].width <= 640, `${name} full`);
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
