const test = require("node:test");
const assert = require("node:assert/strict");
const { concentration, sampleHolders } = require("./model.js");
test("sorts before taking the top holders, preserving the input", () => {
  const holders = sampleHolders().reverse();
  const r = concentration(holders, 3);
  assert.equal(r.share, 60);
  assert.equal(r.held, 6000);
  assert.equal(r.total, 10000);
  assert.equal(holders[0].tokens, 150);
  assert.equal(concentration(holders, 5).held, 7900);
});
test("reserve exclusion recomputes both parts of the ratio", () => {
  const r = concentration(sampleHolders(), 3, true);
  assert.equal(r.held, 4000);
  assert.equal(r.total, 7000);
  assert.equal(r.remaining, 3000);
  assert.equal(concentration(sampleHolders(), 10, true).count, 9);
  assert.equal(concentration(sampleHolders(), 10, true).share, 100);
});
test("rejects empty or ambiguous data", () => {
  const row = { name: "A", tokens: 1 };
  assert.throws(() => concentration([], 1));
  assert.throws(() => concentration([row, row], 1));
  assert.throws(() => concentration([row], 0));
  assert.throws(() => concentration([{ name: "B", tokens: -1 }], 1));
});
