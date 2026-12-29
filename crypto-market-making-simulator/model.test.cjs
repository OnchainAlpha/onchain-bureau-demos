const test = require("node:test");
const assert = require("node:assert/strict");
const { simulate } = require("./model.js");

test("the sample adds 100 tokens and pays a net $994", () => {
  const run = simulate(["bid", "bid", "ask"]);
  assert.equal(run.bid, 998);
  assert.equal(run.ask, 1002);
  assert.equal(run.tokens, 600);
  assert.equal(run.cash, 400600);
  assert.deepEqual(
    run.fills.map((f) => f.tokens),
    [600, 700, 600],
  );
});

test("cash limits bids and a later sale restores quoting capacity", () => {
  const run = simulate(["bid", "bid", "bid", "ask"], 4, 400);
  assert.deepEqual(
    run.fills.map((f) => f.filled),
    [400, 101, 0, 400],
  );
  assert.equal(run.fills[1].cash, 2);
  assert.equal(run.bidSize, 400);
});

test("sales never use borrowed tokens", () => {
  const run = simulate(["ask", "ask", "ask"], 40, 350);
  assert.deepEqual(
    run.fills.map((f) => f.filled),
    [350, 150, 0],
  );
  assert.equal(run.tokens, 0);
  assert.equal(run.askSize, 0);
  assert.equal(run.cash, 1010000);
});

test("rejects unknown sides, odd cent spreads and fractional tokens", () => {
  assert.throws(() => simulate(["take"]), RangeError);
  assert.throws(() => simulate([], 3), RangeError);
  assert.throws(() => simulate([], 4, 1.5), RangeError);
});
