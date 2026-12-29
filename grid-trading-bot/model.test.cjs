const test = require("node:test");
const assert = require("node:assert/strict");
const { grid, path } = require("./model.js");
test("successive moves fill crossed levels in order", () => {
  const run = grid(path.slice(0, 3), 2);
  assert.deepEqual(
    run.fills.map((r) => r.price),
    [98, 96, 94, 96, 98, 100, 102],
  );
  assert.equal(run.tokens, 2);
  assert.equal(run.cash, 408);
});
test("oscillating around the last fill never duplicates an order", () => {
  assert.equal(grid([100, 98, 99, 97, 98], 2).fills.length, 1);
});
test("the endpoints cap inventory and spending", () => {
  const low = grid([100, 1], 1);
  assert.equal(low.tokens, 6);
  assert.equal(low.cash, 6);
  assert.equal(grid([100, 500], 2).tokens, 0);
});
test("invalid inputs", () => assert.throws(() => grid([100, 98], 0), RangeError));
