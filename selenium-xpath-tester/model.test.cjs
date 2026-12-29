const test = require("node:test");
const assert = require("node:assert/strict");
const { matchFixture } = require("./model.js");

test("searches fixture descendants in document order", () => {
  assert.deepEqual(
    matchFixture("//button").map((r) => r.id),
    ["early", "later"],
  );
  assert.equal(matchFixture("//*").length, 6);
  assert.deepEqual(matchFixture("//input"), []);
});
test("attribute and exact text equality", () => {
  assert.equal(matchFixture("//*[@id='later']")[0].tag, "button");
  assert.equal(matchFixture('//h3[text()="Print lab"]')[0].id, "print");
  assert.deepEqual(matchFixture("//section[text()='Print lab']"), []);
  assert.deepEqual(matchFixture("//button[@text='Choose morning']"), []);
});
test("unsupported syntax is distinct from a missing element", () => {
  for (const value of ["//button[1]", "//button | //h3", "//a[@id='test\"]", "alert()"])
    assert.throws(() => matchFixture(value));
});
