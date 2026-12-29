const test = require("node:test");
const assert = require("node:assert/strict");
const { makeThread } = require("./model.js");
test("keeps paragraphs and fits labels in the budget", () => {
  assert.deepEqual(makeThread("one two\n\nthree", 12), ["1/2 one two", "2/2 three"]);
  assert.deepEqual(makeThread("one   two\nthree", 10, false), ["one two", "three"]);
});
test("handles a two-digit total without losing words", () => {
  const parts = makeThread("bird ".repeat(24), 13);
  assert.ok(parts.length > 9);
  assert.ok(parts.every((s) => s.length <= 13));
  assert.equal(
    parts.map((s) => s.split(" ").slice(1).join(" ")).join(" "),
    "bird ".repeat(24).trim(),
  );
  assert.ok(parts.at(-1).startsWith(parts.length + "/" + parts.length + " "));
});
test("counts code points and catches unbreakable tokens", () => {
  assert.deepEqual(makeThread("🌟".repeat(6), 10), ["1/1 " + "🌟".repeat(6)]);
  assert.throws(() => makeThread("1234567", 10), /word/);
  assert.deepEqual(makeThread("  "), []);
});
