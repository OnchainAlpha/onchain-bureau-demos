const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () =>
  assert.equal(calculate("Which clay?\nNice!\nwhich clay??").rows[0].count, 2));
test("ignore bare punctuation", () => assert.equal(calculate("?\n??").seen, 0));
test("replay includes only the selected lines", () => assert.equal(calculate("A?\nB?", 1).seen, 1));
test("stable ties and optional grouping", () => {
  const text = "B?\nA?\nB?\nA?";
  assert.equal(calculate(text).rows[0].question, "B?");
  assert.equal(calculate(text, 4, false).rows.length, 4);
});
