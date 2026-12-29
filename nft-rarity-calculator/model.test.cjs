const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () => assert.equal(calculate(7, 3).score, 20));
test("rare badge ranks first", () => assert.equal(calculate(7, 3).rank, 1));
test("equal backgrounds share rank", () => {
  assert.equal(calculate(7, 1).tied, 6);
  assert.equal(calculate(7, 1).score, 4);
});
test("badge outside the collection", () => assert.throws(() => calculate(13, 1)));
