const test = require("node:test");
const assert = require("node:assert/strict");
const { difference } = require("./model.js");
test("both legs and the fixed transfer are charged once", () => {
  assert.deepEqual(difference(100, 101, 50, 20, 25), {
    gross: 50,
    buyFee: 10,
    sellFee: 10.1,
    costs: 45.1,
    net: 4.9,
  });
});
test("a narrower quantity can erase the positive gap", () => {
  assert.equal(difference(100, 101, 10, 20, 25).net, -19.02);
  assert.equal(difference(105, 100, 2, 0, 0).net, -10);
});
test("fees round to cents on each side", () => {
  const run = difference(1, 1, 1, 50, 0);
  assert.equal(run.costs, 0.02);
});
test("invalid inputs", () => assert.throws(() => difference(0, 101, 2, 1, 1), RangeError));
