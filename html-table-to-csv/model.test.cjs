const test = require("node:test");
const assert = require("node:assert/strict");
const { tableToCsv, encodeCell } = require("./model.js");
test("escapes quotes, commas and embedded line breaks", () => {
  const r = tableToCsv(
    [
      ["Item", "Note"],
      ['Ink "Sea"', "a,b"],
      ["Sheet", "a\nb"],
    ],
    [0, 1],
  );
  assert.equal(r.csv, 'Item,Note\r\n"Ink ""Sea""","a,b"\r\nSheet,"a\nb"');
});
test("formula-like values get an apostrophe even after whitespace", () => {
  for (const text of ["=1", "+2", " -2", "@tag", "\t=2", "\nA", "＝2"])
    assert.ok(encodeCell(text).guarded);
  assert.equal(encodeCell("+2 extras").value, "'+2 extras");
  assert.equal(encodeCell("0").guarded, false);
});
test("omitted columns cannot contribute rows or guards", () => {
  const table = [
    ["ID", "Note"],
    [0, "+2"],
  ];
  assert.deepEqual(tableToCsv(table, [0]), { csv: "ID\r\n0", guarded: 0 });
  assert.equal(tableToCsv(table, []).csv, "");
  assert.throws(() => tableToCsv(table, [0, 0]));
  assert.throws(() => tableToCsv(table, [2]));
});
