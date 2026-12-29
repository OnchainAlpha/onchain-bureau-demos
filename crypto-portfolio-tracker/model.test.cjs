const test = require("node:test");
const assert = require("node:assert/strict");
const { revalue } = require("./model.js");
test("holding contributions sum to the change in cents", () => {
  const p = revalue([12, -10, 5]);
  assert.deepEqual(
    p.rows.map((row) => row.change),
    [60000, -30000, 10000],
  );
  assert.equal(p.total, 1040000);
  assert.equal(p.percent, 4);
});
test("a larger weight creates a larger contribution at the same percentage", () => {
  const p = revalue([10, 10, 10]);
  assert.equal(p.change, 100000);
  assert.equal(p.rows[0].change, 50000);
  assert.equal(revalue([0, 0, 0]).total, 1000000);
  assert.equal(revalue([0, 10, -15]).change, 0);
});
test("validates the full scenario", () => {
  for (const moves of [[1], [-51, 0, 0], [0, NaN, 0], [0, 2.4, 0]])
    assert.throws(() => revalue(moves));
});
