const test = require("node:test");
const assert = require("node:assert/strict");
const { quoteSwap } = require("./model.js");

test("separates the swap fee and curve effects", () => {
  const swap = quoteSwap(1000, 100000, 30);
  assert.equal(swap.feePaid, 3);
  assert.equal(swap.output.toFixed(2), "98.72");
  assert.ok(Math.abs(1 - swap.output / swap.afterFee - swap.impact) < 1e-12);
});
test("without fees the product of reserves is unchanged", () => {
  const swap = quoteSwap(1000, 10000, 0);
  assert.ok(Math.abs((1000 - swap.output) * 11000 - 10000000) < 1e-8);
  assert.ok(swap.average > 10);
});
test("larger reserves reduce curve impact", () => {
  assert.ok(quoteSwap(2000, 20000, 30).impact < quoteSwap(2000, 10000, 30).impact);
});
test("invalid inputs do not produce quotes", () => {
  for (const args of [
    [0, 100, 1],
    [1, 0, 10],
    [1, 100, -1],
    [1, 100, 10000],
    [NaN, 1, 0],
  ])
    assert.throws(() => quoteSwap(...args));
});
