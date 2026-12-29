const test = require("node:test");
const assert = require("node:assert/strict");
const { estimate } = require("./model.js");
const load = { daily: 1000, input: 2000, output: 500, cache: 50 };
test("compare illustrative plans", () => {
  const a = estimate(load, [2, 0.5, 8]);
  assert.deepEqual(a, { read: 60, reuse: 15, write: 120, total: 195 });
  assert.equal(estimate(load, [1, 0.8, 12]).total, 234);
});
test("full cache applies only to input", () => {
  assert.equal(estimate({ ...load, cache: 100 }, [2, 0.5, 8]).total, 150);
  assert.equal(estimate({ ...load, daily: 0 }, [2, 0.5, 8]).total, 0);
});
test("reject invalid rates and volumes", () => {
  assert.throws(() => estimate(load, [1, 2, -1]));
  assert.throws(() => estimate({ ...load, daily: 1.2 }, [1, 2, 3]));
  assert.throws(() => estimate({ ...load, cache: 120 }, [1, 2, 3]));
});
