const test = require("node:test");
const assert = require("node:assert/strict");
const { engagement } = require("./model.js");
test("both rates share one numerator", () => {
  const p = [160, 20, 40, 20, 3000, 6000];
  assert.deepEqual(engagement(p), { total: 240, byReach: 8, byFollowers: 4 });
  assert.equal(engagement(p, false).byReach, 6);
});
test("a missing base is distinct from zero activity and rates can exceed 100", () => {
  assert.equal(engagement([0, 0, 0, 0, 0, 10]).byReach, null);
  assert.equal(engagement([0, 0, 0, 0, 0, 10]).byFollowers, 0);
  assert.equal(engagement([3, 0, 0, 0, 2, 0]).byReach, 150);
});
test("rejects fractional, absent or negative counts", () => {
  for (const n of [null, NaN, 0.5, -1, 1e10]) assert.throws(() => engagement([n, 0, 0, 0, 2, 3]));
  assert.throws(() => engagement([]));
});
