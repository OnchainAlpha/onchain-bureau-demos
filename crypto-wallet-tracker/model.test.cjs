const test = require("node:test");
const assert = require("node:assert/strict");
const { walletHistory } = require("./model.js");
test("replays the balance before applying direction filters", () => {
  const sent = walletHistory(6, "sent");
  assert.equal(sent.balance, 665);
  assert.equal(sent.rows.length, 3);
  assert.equal(sent.visibleTotal, -165);
  assert.equal(sent.balance, walletHistory(6, "received").balance);
  assert.equal(sent.received, 330);
});
test("a partial day carries through both directions", () => {
  assert.deepEqual(walletHistory(3).balances, [500, 620, 575, 635]);
  assert.equal(walletHistory(0).balance, 500);
  assert.equal(walletHistory(1, "sent").rows.length, 0);
});
test("invalid cutoffs and filters are rejected", () => {
  assert.throws(() => walletHistory(7));
  assert.throws(() => walletHistory(-1));
  assert.throws(() => walletHistory(2, "buy"));
});
