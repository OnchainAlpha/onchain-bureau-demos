const test = require("node:test");
const assert = require("node:assert/strict");
const { readField } = require("./model.js");
const data = '{"body":{"city":"Port","lines":[{"qty":12}],"gift":false,"my key":null}}';
test("accepts three field path forms and preserves scalar types", () => {
  assert.equal(readField(data, "{{ $json.body.city }}").value, "Port");
  assert.equal(readField(data, "{{$json['body'].lines[0].qty}}").value, 12);
  assert.equal(readField(data, '{{ $json.body["gift"] }}').value, false);
  assert.equal(readField(data, "{{$json.body['my key']}}").type, "Null");
});
test("rejects reserved, inherited, computed and executable input", () => {
  for (const path of [
    ".constructor",
    ".prototype",
    ".toString",
    ".__proto__",
    ".body.city.trim()",
    ".body.lines.length",
    ".body[city]",
    ".body.city + 1",
  ]) {
    assert.throws(() => readField(data, "{{ $json" + path + " }}"));
  }
  assert.throws(() => readField('{"constructor":5}', "{{ $json.constructor }}"));
});
test("rejects malformed, container and missing values", () => {
  assert.throws(() => readField("not json", "{{ $json.x }}"));
  assert.throws(() => readField(data, "{{ $json.body }}"));
  assert.throws(() => readField(data, "{{ $json.body.lines[2] }}"));
  assert.throws(() => readField(data, "{{ $json }}"));
});
