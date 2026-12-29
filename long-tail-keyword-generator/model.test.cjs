const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () =>
  assert.equal(
    calculate("hiking boots", "best", "for beginners").phrases[0],
    "best hiking boots for beginners",
  ));
test("every modifier pairs with every audience", () =>
  assert.equal(calculate("boots", "red\nblue", "for rain\nfor snow").phrases.length, 4));
test("skip blank lines and duplicate options", () =>
  assert.deepEqual(calculate("  boots  ", "Waterproof\n\n waterproof ").phrases, [
    "Waterproof boots",
  ]));
test("blank seed gives no ideas", () =>
  assert.deepEqual(calculate(" ", "new", "for kids").phrases, []));
test("seed alone stays intact", () =>
  assert.deepEqual(calculate("City   map").phrases, ["City map"]));
test("flag overflow", () => {
  const r = calculate("maps", Array.from({ length: 101 }, (_, i) => "area " + i).join("\n"));
  assert.equal(r.phrases.length, 100);
  assert.equal(r.truncated, true);
});
