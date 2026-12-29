const test = require("node:test");
const assert = require("node:assert/strict");
const { extractNumbers, formatNumber } = require("./model.js");

test("groups formatting variants with original line references", () => {
  const text = "Office: (202) 555-0108\nDesk: +1 202 555 0108\nAgain 202.555.0108";
  const rows = extractNumbers(text);
  assert.equal(rows.length, 1);
  assert.deepEqual(
    rows[0].sources.map((s) => s.line),
    [1, 2, 3],
  );
  assert.equal(formatNumber(rows[0]), "202-555-0108");
  assert.equal(formatNumber(rows[0], true), "2025550108");
  assert.equal(extractNumbers(text, false).length, 3);
});
test("extensions remain distinct", () => {
  const rows = extractNumbers("202-555-0104 ext. 7, 202-555-0104 x8, 202-555-0104");
  assert.deepEqual(
    rows.map((x) => x.extension),
    ["7", "8", ""],
  );
});
test("partial numbers and embedded digit sequences are ignored", () => {
  assert.deepEqual(extractNumbers("555-0102 202-555-01 00202555010234 row2025550102x"), []);
  assert.throws(() => extractNumbers(null));
});
