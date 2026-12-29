const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () =>
  assert.equal(calculate("Tidehouse\nCafe · East Bank\n4.2 (86 reviews)", 4).reviews, 86));
test("reject impossible ratings", () =>
  assert.deepEqual(calculate("B\nX · Y\n6.0 (25 reviews)").invalid, [1]));
test("enforce minimum samples", () =>
  assert.equal(calculate("B\nX · Y\n4.9 (7 reviews)", 4.5, 25).reviews, 0));
test("sort descending by reviews", () =>
  assert.equal(
    calculate("C\nX · Y\n4.9 (7 reviews)\n\nD\nX · Y\n4.5 (14 reviews)").rows[0].name,
    "D",
  ));
test("reject negative cutoff", () => assert.throws(() => calculate("", 4, -1)));
