const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () =>
  assert.equal(calculate(["done", "open", "open"], "open", 2).pass, true));
test("empty completion set", () => assert.ok(calculate(["open"], "done", 0).pass));
test("different expectation fails", () => assert.equal(calculate(["open"], "open", 2).pass, false));
test("generated selector", () => assert.match(calculate([], "done", 1).chain, /data-state=done/));
