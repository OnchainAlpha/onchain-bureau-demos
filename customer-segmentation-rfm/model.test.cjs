const test = require("node:test");
const assert = require("node:assert/strict");
const { segment, customers } = require("./model.js");
test("all three thresholds include equality", () => {
  const sample = segment(customers, 28, 3, 1000);
  assert.deepEqual(
    sample.map((r) => r.group),
    ["Core", "Core", "Developing", "Lapsed core", "Lapsed core", "Inactive"],
  );
});
test("recency changes independently from spend and order count", () => {
  assert.equal(segment(customers, 45, 3, 1000)[3].group, "Core");
  assert.equal(segment(customers, 45, 6, 1000)[0].group, "Developing");
  assert.equal(segment(customers, 45, 3, 1500)[4].group, "Inactive");
});
test("invalid inputs", () => {
  assert.throws(() => segment(customers, -1, 3, 1000), RangeError);
  assert.throws(() => segment([["X", 5, 0.5, 50]], 28, 3, 1000), RangeError);
});
