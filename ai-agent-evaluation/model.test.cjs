const test = require("node:test");
const assert = require("node:assert/strict");
const { evaluate, sampleCases } = require("./model.js");
test("a better total can hide a regression", () => {
  const r = evaluate(sampleCases);
  assert.deepEqual([r.oldPass, r.newPass, r.regressions], [4, 5, 1]);
  assert.equal(evaluate(sampleCases, false).regressions, 2);
});
test("distinguish a fixed case from persistent failure", () => {
  assert.deepEqual(
    evaluate("a|x|z|x\nb|x|z|y").rows.map((r) => r.status),
    ["Fixed", "Still failing"],
  );
});
test("invalid inputs do not inflate totals", () => {
  for (const bad of ["", "a|x|a|", "x|a|b|c\nx|a|b|c"]) assert.throws(() => evaluate(bad));
});
