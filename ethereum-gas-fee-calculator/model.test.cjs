const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () => assert.equal(calculate(21000, 24, 3, 40).fee, 567000));
test("cap constrains the priority fee", () => assert.equal(calculate(21000, 24, 3, 25).tip, 21000));
test("waiting and invalid combinations have no cost", () => {
  assert.equal(calculate(21000, 24, 3, 20).ready, false);
  assert.equal(calculate(21000, 2, 4, 3).ready, false);
});
test("base fee exactly meets cap", () => assert.equal(calculate(21000, 10, 3, 10).tip, 0));
test("rejects fractional gas", () => assert.throws(() => calculate(1.7, 1, 0, 1)));
