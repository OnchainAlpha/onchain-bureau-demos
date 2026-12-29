const test = require("node:test");
const assert = require("node:assert/strict");
const { findDuplicates, sampleContacts } = require("./model.js");
test("duplicate groups do not swallow missing or conflicting records", () => {
  const result = findDuplicates(sampleContacts());
  assert.equal(result.count, 7);
  assert.equal(result.uniqueAddresses, 4);
  assert.deepEqual(result.invalid, [8]);
  assert.deepEqual(
    result.duplicates.map((d) => [d.rows, d.conflict]),
    [
      [[2, 4], false],
      [[3, 5], true],
    ],
  );
});
test("case preservation applies only before the at sign", () => {
  const { duplicates } = findDuplicates(sampleContacts(), false);
  assert.equal(duplicates.length, 1);
  assert.equal(duplicates[0].address, "partners@example.org");
});
test("plus tags and dots stay distinct", () => {
  const rows = ["a", "a+a", "a.b", "ab"].map((name) => "Alex\t" + name + "@example.net");
  assert.equal(findDuplicates(rows.join("\r\n")).uniqueAddresses, 4);
});
test("reject malformed rows, keep physical row numbers and never merge by name", () => {
  const r = findDuplicates("\nA\tbad\nA\ta@example.com\nA\tb@example.net\nA\tb@example.net\textra");
  assert.deepEqual(r.invalid, [2, 5]);
  assert.equal(r.duplicates.length, 0);
  assert.equal(findDuplicates("").count, 0);
});
