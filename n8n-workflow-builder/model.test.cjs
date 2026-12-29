const test = require("node:test");
const assert = require("node:assert/strict");
const { previewFlow } = require("./model.js");
test("confirmation runs before the size branch", () => {
  const r = previewFlow();
  assert.equal(r.passed, 4);
  assert.equal(r.large, 2);
  assert.equal(r.trace[2].route, "Filtered");
  assert.equal(r.trace[3].route, "Large");
});
test("bypass keeps all orders and size still decides", () => {
  const r = previewFlow({ bypass: true });
  assert.equal(r.passed, 6);
  assert.equal(r.regular, 3);
  assert.equal(r.large, 3);
});
test("a second batch and bad options", () => {
  assert.equal(previewFlow({ batch: "evening", limit: 25 }).large, 1);
  assert.throws(() => previewFlow({ limit: 0 }));
  assert.throws(() => previewFlow({ batch: "x" }));
});
