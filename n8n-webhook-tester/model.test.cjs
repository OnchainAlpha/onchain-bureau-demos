const test = require("node:test");
const assert = require("node:assert/strict");
const { mapPayload } = require("./model.js");
test("flat values preserve types, including zero and false", () => {
  const r = mapPayload('{"sku":"K","count":0,"zone":false}');
  assert.deepEqual(r.output, { product: "K", quantity: 0, location: false });
  assert.deepEqual(r.missing, []);
});
test("a renamed field can be mapped explicitly", () => {
  const body = '{"sku":"A","units":8,"zone":"East"}';
  assert.deepEqual(mapPayload(body).missing, ["quantity"]);
  assert.equal(mapPayload(body, ["sku", "units", "zone"]).output.quantity, 8);
});
test("missing and nested data are not scalar fields", () => {
  const result = mapPayload('{"sku":null,"zone":{"name":"A"}}');
  assert.equal(result.missing.length, 3);
  for (const invalid of ["{", "[]", "null", "1"]) assert.throws(() => mapPayload(invalid));
  assert.throws(() => mapPayload("{}", []));
});
