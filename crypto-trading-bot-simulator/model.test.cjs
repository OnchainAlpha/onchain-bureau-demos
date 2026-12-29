const test = require("node:test");
const assert = require("node:assert/strict");
const { replay, closes } = require("./model.js");
test("a signal waits for the next closing price", () => {
  const start = replay([100, 110], 2, 10);
  assert.equal(start.rows[1].next, "buy");
  assert.equal(start.tokens, 0);
  const run = replay([100, 110, 90, 95], 2, 10);
  assert.deepEqual(run.rows.slice(0, 2), start.rows);
  assert.equal(run.rows[2].fill, "buy");
  assert.equal(run.rows[3].fill, "sell");
  assert.equal(run.value, 2048.15);
});
test("no average before warmup and no action on ties", () => {
  const run = replay([99, 99, 99], 3, 0);
  assert.deepEqual(
    run.rows.map((r) => r.average),
    [null, null, 99],
  );
  assert.equal(run.value, 2000);
});
test("unaffordable orders stay flat", () => assert.equal(replay([99, 100, 250], 2, 5).tokens, 0));
test("invalid inputs", () => {
  assert.throws(() => replay([], 3, 0), RangeError);
  assert.throws(() => replay(closes, 0, 10), RangeError);
});
