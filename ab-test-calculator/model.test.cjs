const test = require("node:test");
const assert = require("node:assert/strict");
const { compare } = require("./model.js");
test("fixed rates with larger samples give narrower bounds", () => {
  const small = compare(120, 1000, 145, 1000);
  const large = compare(1200, 10000, 1450, 10000);
  assert.ok(Math.abs(small.difference - 0.025) < 1e-12);
  assert.ok(small.low < 0 && small.high > 0);
  assert.ok(large.low > 0 && large.high < small.high);
});
test("swapping sample order reverses the interval", () => {
  const a = compare(1, 7, 9, 13),
    b = compare(9, 13, 1, 7);
  assert.equal(a.low, -b.high);
  assert.equal(a.high, -b.low);
});
test("zero counts retain uncertainty, including a one-person group", () => {
  const r = compare(0, 1, 0, 1);
  assert.ok(Math.abs(r.high - 0.79345) < 0.00001);
  assert.ok(r.low < 0);
  assert.equal(compare(0, 20, 20, 20).high, 1);
});
test("rejects impossible counts", () => {
  for (const pair of [
    [0, 0],
    [2, 1],
    [-1, 10],
    [0.2, 5],
  ])
    assert.throws(() => compare(...pair, 2, 10), RangeError);
});
