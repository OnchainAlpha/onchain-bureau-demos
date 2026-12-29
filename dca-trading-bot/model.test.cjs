const test = require("node:test");
const assert = require("node:assert/strict");
const { compare, paths } = require("./model.js");
test("the dip example uses the same $600 twice", () => {
  const run = compare(paths.dip, 600, 0);
  assert.ok(Math.abs(run.recurring - 850) < 1e-10);
  assert.equal(run.upfront, 720);
  assert.equal(run.lots[1], 1.25);
});
test("constant prices and proportional fees leave equal values", () => {
  const run = compare([50, 50, 50], 300, 100);
  assert.equal(run.fees, 3);
  assert.equal(run.recurring, run.upfront);
});
test("the rising path reverses which holding is larger", () => {
  const r = compare(paths.rise, 600, 0);
  assert.ok(r.upfront > r.recurring);
});
test("invalid inputs", () => {
  assert.throws(() => compare([1, 0], 100, 0), RangeError);
  assert.throws(() => compare([], 10, 1), RangeError);
});
