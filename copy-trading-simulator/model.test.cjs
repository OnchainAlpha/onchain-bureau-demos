const test = require("node:test");
const assert = require("node:assert/strict");
const { allocate, purchases } = require("./model.js");
test("caps apply before the remaining cash limit", () => {
  const run = allocate(purchases, 600, 10, 180);
  assert.deepEqual(
    run.rows.map((r) => r.allocated),
    [120, 180, 80, 180, 40],
  );
  assert.ok(run.rows[1].capLimited);
  assert.ok(run.rows[4].cashLimited);
  assert.equal(run.remaining, 0);
});
test("whole percentages preserve cents and orders after exhaustion are skipped", () => {
  const run = allocate([3, 5, 8], 1, 25, 5);
  assert.deepEqual(
    run.rows.map((r) => r.allocated),
    [0.75, 0.25, 0],
  );
  assert.equal(run.spent, 1);
});
test("a zero cap keeps the full balance", () =>
  assert.equal(allocate(purchases, 50, 50, 0).remaining, 50));
test("invalid inputs", () => assert.throws(() => allocate([100], 10, 101, 5), RangeError));
