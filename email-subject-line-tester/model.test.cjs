const test = require("node:test");
const assert = require("node:assert/strict");
const { inspectSubject } = require("./model.js");

test("counts code points and reserves space for the ellipsis", () => {
  assert.equal(inspectSubject("🌍 abc", 4).preview, "🌍 a…");
  assert.equal(inspectSubject("Hi 🌍", 4).clipped, false);
  assert.equal(inspectSubject("Workshop exercise", 10).preview, "Workshop …");
});
test("flags incomplete or noisy copy without scoring delivery", () => {
  assert.equal(inspectSubject("Re: URGENT!!", 32).flags.length, 3);
  assert.equal(inspectSubject("Hi {{name}}", 32).flags.length, 1);
  assert.equal(inspectSubject("Notes from Q1", 32).flags.length, 0);
  assert.equal(inspectSubject(" ", 10).characters, 0);
});
test("rejects invalid widths", () => {
  for (const n of [1, 0, 1.8, "3"]) assert.throws(() => inspectSubject("Hello", n));
});
