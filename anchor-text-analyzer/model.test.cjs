const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () => assert.equal(calculate("Field guide\nField Guide\nMap").distinct, 2));
test("case-sensitive grouping preserves spelling", () => {
  const r = calculate("Fern\nfern\nFern", true);
  assert.equal(r.distinct, 2);
  assert.equal(r.phrases[0].count, 2);
});
test("whitespace, case and accented variants", () => {
  const r = calculate("  Café  guide\ncafe\u0301  GUIDE");
  assert.equal(r.distinct, 1);
  assert.equal(r.phrases[0].label, "Café guide");
});
test("empty input", () =>
  assert.deepEqual(calculate("\n\t"), { total: 0, phrases: [], distinct: 0, repeats: 0 }));
test("shares and repeats", () => {
  const r = calculate("A\nA\nB\nB\n");
  assert.equal(r.phrases[0].share, 50);
  assert.equal(r.phrases[0].label, "A");
  assert.equal(r.repeats, 2);
});
test("special strings are plain labels", () =>
  assert.equal(calculate("__proto__\ntoString").distinct, 2));
