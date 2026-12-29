const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () =>
  assert.equal(calculate("coastal trail | 60 | 1200\nridge trail | 30 | 300").ctr, 6));
test("filter contains and merges case variants", () => {
  const r = calculate("Trail | 5 | 100\nTRAIL | 2 | 40\nMap | 1 | 2", "raI");
  assert.equal(r.rows.length, 1);
  assert.equal(r.clicks, 7);
  assert.equal(r.ctr, 5);
});
test("invalid inputs do not inflate totals", () => {
  const r = calculate("f | 10 | 9\na | 5.2 | 55\n | 1 | 2\nx | | 4\ny | 1 | 1000000001");
  assert.equal(r.skipped, 5);
  assert.equal(r.impressions, 0);
});
test("zero impressions", () => assert.equal(calculate("guide | 0 | 0").ctr, null));
test("descending clicks", () => assert.equal(calculate("A|5|100\nB|20|150").rows[0].query, "B"));
test("empty filter result", () => assert.equal(calculate("A|5|100", "walk").rows.length, 0));
