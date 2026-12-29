const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () => assert.equal(calculate("2026-03-01 | 18\n2026-03-08 | 10").net, 8));
test("sort before comparing", () =>
  assert.equal(calculate("2026-04-04 | 7\n2026-04-01 | 3").previous, -4));
test("last valid reading per day", () => {
  const r = calculate("2026-04-01 | 7\n2026-04-01 | 4\n2026-04-01 | 0");
  assert.equal(r.skipped, 2);
  assert.equal(r.latest, 4);
  assert.equal(r.previous, null);
});
test("impossible dates and invalid ranks", () => {
  const r = calculate("2025-02-29 | 2\n2026-01-30 | -2\n2026-04-01 | 10001\n2026-13-06 | 1");
  assert.equal(r.skipped, 4);
  assert.equal(r.latest, null);
});
test("latest change differs from net", () => {
  const r = calculate("2024-02-29 | 18\n2024-03-02 | 6\n2024-03-04 | 10");
  assert.equal(r.previous, -4);
  assert.equal(r.net, 8);
});
