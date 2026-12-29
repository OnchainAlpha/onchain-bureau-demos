const test = require("node:test");
const assert = require("node:assert/strict");
const { mergeRows } = require("./model.js");

test("withholds incomplete drafts and identifies each missing field once", () => {
  const rows = mergeRows("Hi {{name}} {{team}} {{team}}", "name|team\n Jo | One \nRae|");
  assert.equal(rows[0].text, "Hi Jo One One");
  assert.deepEqual(rows[1], { missing: ["team"], text: "" });
});
test("field insertion is literal and never recursive", () => {
  assert.equal(mergeRows("Hi {{ name }}", "name\n{{team}} $&")[0].text, "Hi {{team}} $&");
  assert.deepEqual(mergeRows("Hi {{constructor}}", "name\nRae")[0].missing, ["constructor"]);
});
test("malformed fields, duplicate headers and extra columns fail explicitly", () => {
  for (const data of ["a|a\n1|2", "name\n1|2", "name", "bad name\nX"])
    assert.throws(() => mergeRows("Hi {{name}}", data));
  assert.throws(() => mergeRows("Hi {{bad key}}", "name\nA"));
});
