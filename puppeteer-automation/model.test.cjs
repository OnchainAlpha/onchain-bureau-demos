const test = require("node:test");
const assert = require("node:assert/strict");
const { typingTrace } = require("./model.js");
test("prefixes narrow the local catalog", () => {
  const r = typingTrace("ink");
  assert.deepEqual(
    r.map((step) => step.matches.length),
    [6, 5, 4, 2],
  );
  assert.equal(r.at(-1).text, "ink");
});
test("case and spaces do not alter the final match", () => {
  assert.equal(typingTrace(" INK ").at(-1).matches.length, 2);
  assert.equal(typingTrace("x").at(-1).matches.length, 0);
});
test("empty, Unicode and invalid queries", () => {
  assert.equal(typingTrace("").length, 1);
  assert.equal(typingTrace("🎨").length, 2);
  assert.throws(() => typingTrace("a".repeat(25)));
});
