const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () =>
  assert.equal(calculate([{ action: "ribbon", value: true }, { action: "card" }]).cards, 1));
test("fresh replay is repeatable", () => {
  const tape = [{ action: "color", value: "Peach" }, { action: "card" }];
  assert.deepEqual(calculate(tape), calculate(tape));
  assert.equal(calculate(tape).color, "Peach");
});
test("ignore unknown inputs", () =>
  assert.deepEqual(
    calculate([
      { action: "color", value: "Other" },
      { action: "ribbon", value: "false" },
    ]),
    calculate([]),
  ));
test("enforce capacity", () =>
  assert.equal(calculate(Array(14).fill({ action: "card" })).cards, 12));
