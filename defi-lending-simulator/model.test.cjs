const test = require("node:test");
const assert = require("node:assert/strict");
const { loanHealth } = require("./model.js");

test("marks a deposit to market before applying the threshold", () => {
  assert.deepEqual(loanHealth(200, 1000, 80), {
    value: 2000,
    adjusted: 1600,
    buffer: 600,
    factor: 1.6,
    boundaryPrice: 125,
    status: "above",
  });
});
test("distinguishes a precise boundary from a shortfall", () => {
  assert.equal(loanHealth(125, 1000, 80).status, "at");
  assert.equal(loanHealth(100, 1000, 80).buffer, -200);
  assert.equal(loanHealth(100, 1000, 80).status, "below");
});
test("zero debt means no finite threshold price or ratio", () => {
  const loan = loanHealth(200, 0, 80);
  assert.equal(loan.factor, null);
  assert.equal(loan.boundaryPrice, null);
});
test("invalid inputs fail", () => {
  for (const args of [
    [0, 100, 80],
    [10, -1, 50],
    [NaN, 20, 20],
    [1, 1, 0],
    [1, 1, 101],
  ])
    assert.throws(() => loanHealth(...args));
});
