const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () => assert.equal(calculate(["AGENTS.md", "SOUL.md", "", ""]).correct, 2));
test("all assigned", () =>
  assert.equal(calculate(["AGENTS.md", "SOUL.md", "USER.md", "IDENTITY.md"]).correct, 4));
test("wrong assignments stay visible", () =>
  assert.equal(calculate(["USER.md", "", "", ""]).remaining, 3));
test("missing row", () => assert.throws(() => calculate([])));
