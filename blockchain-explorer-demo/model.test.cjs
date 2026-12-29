const test = require("node:test");
const assert = require("node:assert/strict");
const { locateRecord, sampleChain } = require("./model.js");
test("a block lookup selects its first transaction and sums both amounts", () => {
  const hit = locateRecord("#4101");
  assert.equal(hit.total, 150);
  assert.equal(hit.selected.id, "TX-03");
  assert.equal(locateRecord(4102).total, 180);
});
test("a transaction leads back to its containing block", () => {
  assert.equal(locateRecord(" tx-04 ").selected.to, "Loft");
  for (const b of sampleChain())
    for (const t of b.transfers) {
      const hit = locateRecord(t.id);
      assert.equal(hit.block.height, b.height);
      assert.deepEqual(hit.selected, t);
    }
});
test("no partial or unavailable matches", () => {
  for (const key of ["TX", "410", "TX-07", "", "4101junk"]) assert.equal(locateRecord(key), null);
});
