const test = require("node:test");
const assert = require("node:assert/strict");
const { plan } = require("./model.js");
test("the 12-sale example needs 240 leads", () =>
  assert.deepEqual(plan(12, 40, 50, 25), { leads: 240, qualified: 96, meetings: 48, sales: 12 }));
test("rounds people up at each stage", () => {
  assert.deepEqual(plan(1, 80, 80, 80), { leads: 4, qualified: 3, meetings: 2, sales: 1 });
  assert.equal(plan(3, 100, 100, 100).leads, 3);
});
test("invalid assumptions cannot generate targets", () => {
  for (const bad of [0, 101, 2.5, NaN]) assert.throws(() => plan(12, 40, 50, bad), RangeError);
});
