const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () =>
  assert.equal(calculate("hiking boots\nblue hiking boots", 50).clusters.length, 1));
test("a bridge connects two earlier groups", () =>
  assert.equal(calculate("hiking\nboots\nhiking boots").clusters.length, 1));
test("75 percent separates a two-thirds match", () =>
  assert.equal(calculate("hiking boots\nblue hiking boots", 75).clusters.length, 2));
test("handle repeated words and punctuation", () => {
  const r = calculate("Boots!\nboots\nBoots boots\n...", 100);
  assert.equal(r.skipped, 2);
  assert.equal(r.clusters[0].length, 2);
});
test("normalize Unicode", () => assert.equal(calculate("café\ncafe\u0301").count, 1));
test("bound pair comparisons", () =>
  assert.equal(calculate(Array.from({ length: 121 }, (_, i) => "word" + i).join("\n")).skipped, 1));
