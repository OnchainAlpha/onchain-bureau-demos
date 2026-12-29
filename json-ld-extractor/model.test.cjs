const test = require("node:test");
const assert = require("node:assert/strict");
const { extractRecords } = require("./model.js");
test("filters graph records by exact type, including type arrays", () => {
  const text = '{"@graph":[{"@type":"Store"},{"@type":["Product","Book"],"name":"Print"}]}';
  const out = extractRecords(text, "Product");
  assert.equal(out.total, 2);
  assert.equal(out.rows.length, 1);
  assert.equal(out.rows[0].path, '$["@graph"][1]');
  assert.equal(extractRecords(text, "product").rows.length, 0);
});
test("skips context metadata and retains typed descendants", () => {
  const r = extractRecords('[{"@context":{"name":{"@type":"Text"}},"offers":{"@type":"Offer"}}]');
  assert.equal(r.total, 1);
  assert.equal(r.rows[0].name, "Unnamed");
  assert.equal(r.rows[0].path, "$[0].offers");
});
test("rejects malformed, excessive or non-container inputs", () => {
  for (const text of ["{", "false", "null", "[".repeat(35) + "{}" + "]".repeat(35)])
    assert.throws(() => extractRecords(text));
  assert.equal(extractRecords("{}").total, 0);
});
