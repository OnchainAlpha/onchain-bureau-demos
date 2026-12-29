const test = require("node:test");
const assert = require("node:assert/strict");
const { compareLiquidity } = require("./model.js");

test("a doubled token price preserves the original product of reserves", () => {
  const r = compareLiquidity(1000, 10, 20);
  assert.equal(r.hold, 1500);
  assert.equal(r.pool.toFixed(2), "1414.21");
  assert.ok(Math.abs(r.dollars * r.tokens - 25000) < 1e-8);
  assert.equal((r.relative * 100).toFixed(2), "-5.72");
});
test("equal prices remove the gap", () => {
  assert.deepEqual(compareLiquidity(1000, 10, 10), {
    hold: 1000,
    pool: 1000,
    dollars: 500,
    tokens: 50,
    gap: 0,
    relative: 0,
  });
});
test("reciprocal price changes have equal relative loss", () => {
  assert.equal(compareLiquidity(1000, 10, 5).relative, compareLiquidity(1000, 10, 20).relative);
});
test("invalid inputs are rejected", () => {
  for (const args of [
    [0, 1, 1],
    [10, 0, 10],
    [10, 1, NaN],
    [10, 1, -1],
  ])
    assert.throws(() => compareLiquidity(...args));
});
