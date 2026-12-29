const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () =>
  assert.equal(calculate("hiking apps | 800 | 25").ranked[0].score, 600));
test("weighting changes the order", () =>
  assert.equal(calculate("a|900|95\nb|300|25").ranked[0].term, "b"));
test("the cap includes ties", () =>
  assert.equal(calculate("a|0|20\nb|100|21", 20).ranked.length, 1));
test("reject missing, negative and out-of-range data", () =>
  assert.equal(calculate("a||25\nb|-1|91\nc|1|101\nfoo").invalid, 4));
test("use the first valid duplicate", () => {
  const result = calculate("A B|x|9\na  b|8|50\na b|1|2");
  assert.equal(result.ranked[0].score, 4);
  assert.equal(result.duplicates, 1);
});
