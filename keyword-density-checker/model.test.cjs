const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () =>
  assert.equal(calculate("A trail map helps.", "trail map").coverage, 50));
test("match whole words only", () =>
  assert.equal(calculate("Trail trailhead trails", "trail").matches, 1));
test("case and punctuation", () =>
  assert.equal(calculate("MAP, map! other", "map map").matches, 1));
test("never count overlapping phrases twice", () =>
  assert.equal(calculate("echo echo echo", "echo echo").matches, 1));
test("empty text or phrase", () => {
  assert.equal(calculate("", "map").density, 0);
  assert.equal(calculate("map", "").matches, 0);
});
test("density differs from coverage for phrases", () =>
  assert.equal(calculate("A trail map helps.", "trail map").density, 25));
test("cap excerpts without losing total", () => {
  const r = calculate("word ".repeat(21), "word");
  assert.equal(r.excerpts.length, 20);
  assert.equal(r.matches, 21);
});
