const test = require("node:test");
const assert = require("node:assert/strict");
const { listResources, readResource } = require("./model.js");

test("listing returns only metadata and separate objects", () => {
  const records = listResources().result.resources;
  assert.equal(records.length, 3);
  assert.ok(records.every((r) => !("text" in r)));
  records[0].name = "Edited";
  assert.equal(listResources().result.resources[0].name, "Workshop brief");
});
test("JSON is returned as text with matching URI and media type", () => {
  const uri = "brief://studio/pilot";
  const [data] = readResource(uri).result.contents;
  assert.equal(data.mimeType, "application/json");
  assert.equal(data.uri, uri);
  assert.equal(JSON.parse(data.text).completed, 6);
});
test("missing and foreign URIs never resolve", () => {
  for (const uri of ["brief://studio/unknown", "brief://studio/pilot/", "file:///example", null])
    assert.equal(readResource(uri).error.code, -32002);
});
