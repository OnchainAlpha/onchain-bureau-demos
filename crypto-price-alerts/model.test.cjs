const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () => assert.equal(calculate(105, 4, 12).alerts.join(","), "3,8"));
test("no cooldown includes all crossings", () =>
  assert.deepEqual(calculate(105, 0, 12).alerts, [3, 5, 8, 11]));
test("already above the line is not a new crossing", () =>
  assert.deepEqual(calculate(90, 0, 12).alerts, []));
test("matching threshold and exact end of cooldown both count", () =>
  assert.deepEqual(calculate(106, 3, 12).alerts, [3, 8, 11]));
test("missing samples rejected", () => assert.throws(() => calculate(101, 2, 13)));
