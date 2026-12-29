const test = require("node:test");
const assert = require("node:assert/strict");
const { sampleLists, combineLists } = require("./model.js");
test("keeping matches excludes an order with no location", () => {
  const { orders, storage } = sampleLists();
  assert.equal(combineLists(orders, storage).rows.length, 3);
  const r = combineLists(orders, storage, "sku", true);
  assert.equal(r.rows.length, 4);
  assert.deepEqual(r.unmatched, ["A4"]);
  assert.equal(r.rows[3].shelf, null);
});
test("a second match creates another output, preserving order", () => {
  const { orders, storage } = sampleLists(true);
  const r = combineLists(orders, storage, "batch");
  assert.deepEqual(
    r.rows.map((x) => x.shelf),
    ["North", "West", "East"],
  );
  assert.deepEqual(r.unmatched, ["A2", "A4"]);
});
test("rejects unknown keys and skips missing or untyped keys", () => {
  assert.throws(() => combineLists([], [], "id"));
  assert.equal(combineLists([{}, { sku: "1" }], [{}, { sku: 1 }]).rows.length, 0);
});
