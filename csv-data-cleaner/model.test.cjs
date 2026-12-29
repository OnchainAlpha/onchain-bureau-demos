const test = require("node:test");
const assert = require("node:assert/strict");
const { clean, parseCsv } = require("./model.js");
test("quoted commas, escaped quotes and line breaks stay in one cell", () => {
  const sample = 'Org,Note\r\n" A, B ","One ""word""\r\nand another"\r\n';
  assert.deepEqual(clean(sample).rows, [
    ["Org", "Note"],
    ["A, B", 'One "word"\nand another'],
  ]);
});
test("blank records, trailing empty cells and interior whitespace", () => {
  const run = clean("A,B\n , \nBright   Hall,\n");
  assert.equal(run.dropped, 1);
  assert.deepEqual(run.rows[1], ["Bright Hall", ""]);
  assert.deepEqual(clean("A,B\n\nx  y,", { collapse: false, remove: false }).rows[1], ["", ""]);
  assert.deepEqual(parseCsv(""), []);
});
test("invalid quotes and inconsistent records fail visibly", () => {
  for (const input of ['"oops', 'abc"x', '"ok"x', "A,B\nonly"])
    assert.throws(() => clean(input), SyntaxError);
});
test("flag formula-like content as plain text", () => {
  const data = clean("A,B\n=1+1,  @test");
  assert.equal(data.flagged, 2);
  assert.equal(data.rows[1][0], "=1+1");
});
