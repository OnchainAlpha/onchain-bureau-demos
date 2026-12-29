const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () => assert.equal(calculate("hiking map | 4 | 2 | 9", 3).gaps.length, 1));
test("unknown rank drops entire row", () => assert.equal(calculate("boots | | 4 | 5").skipped, 1));
test("absence is outside target", () =>
  assert.equal(calculate("lake | - | - | 20", 20).gaps.length, 1));
test("equality at cutoff counts", () => {
  const r = calculate("boots | 3 | 1 | 2", 3);
  assert.equal(r.gaps.length, 0);
  assert.equal(r.site, 1);
});
test("count a query only once even if two rivals qualify", () =>
  assert.equal(calculate("map | 11 | 1 | 1").gaps.length, 1));
test("last valid reading wins", () => {
  const r = calculate("Map|1|1|2\nmap|14|8|3\nmap|0|4|5");
  assert.equal(r.skipped, 2);
  assert.equal(r.gaps.length, 1);
  assert.equal(r.rows.length, 1);
});
