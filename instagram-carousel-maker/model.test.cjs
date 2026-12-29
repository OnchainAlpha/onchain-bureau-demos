const test = require("node:test");
const assert = require("node:assert/strict");
const { splitSlides } = require("./model.js");
test("a paragraph starts a slide before the budget fills", () => {
  assert.deepEqual(splitSlides("one two\r\n\r\nthree four five six", 3), [
    "one two",
    "three four five",
    "six",
  ]);
});
test("preserves punctuation and normalizes whitespace", () => {
  assert.deepEqual(splitSlides("  Blue,\tgold\nand 🌷! ", 2), ["Blue, gold", "and 🌷!"]);
  assert.deepEqual(splitSlides("  "), []);
});
test("reads every word exactly once and rejects invalid settings", () => {
  const text = "the sky turns green at noon";
  assert.equal(splitSlides(text, 2).join(" "), text);
  assert.throws(() => splitSlides(text, 0));
  assert.throws(() => splitSlides(text, 1.5));
});
