import test from "node:test";
import assert from "node:assert/strict";
import { categories, firstShown, gallery } from "./gallery.js";
import { films, filmsFor, homeFilms } from "./films.js";
import { services } from "./services.js";

test("gallery photos are never repeated and use a listed category", () => {
  assert.equal(new Set(gallery.map((g) => g.photo.src)).size, gallery.length);
  assert.equal(new Set(gallery.map((g) => g.title)).size, gallery.length);
  for (const { cat, photo } of gallery) {
    assert.ok(photo, "photo is missing");
    assert.ok(categories.includes(cat), cat);
  }
});

test("every gallery filter shows at least one photo", () => {
  for (const c of categories.slice(1)) {
    assert.ok(gallery.some((g) => g.cat === c), c);
  }
});

test("the gallery fills complete rows, counting the large photo as four", () => {
  for (const count of [firstShown, gallery.length]) {
    for (const columns of [2, 3, 4]) {
      assert.equal((count + 3) % columns, 0, `${count} photos in ${columns} columns`);
    }
  }
});

test("films have a valid YouTube id, a poster and real service pages", () => {
  const ids = services.map((s) => s.id);
  assert.equal(new Set(films.map((f) => f.id)).size, films.length);
  for (const film of films) {
    assert.match(film.id, /^[\w-]{11}$/);
    assert.ok(film.poster, `${film.title} poster`);
    for (const id of film.services) assert.ok(ids.includes(id), id);
  }
});

test("films reach the home page and the matching service page", () => {
  assert.equal(homeFilms.length, 6);
  assert.deepEqual(
    filmsFor("drone-cinematography").map((f) => f.id),
    ["OoeIWPkYvPg"]
  );
});
