const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () => assert.equal(calculate("maps", 4).answer, "Atlas · 06"));
test("halt before reporting", () => assert.equal(calculate("maps", 3).answer, null));
test("report empty search only after last action", () =>
  assert.equal(calculate("coral", 3).answer, "No match"));
test("never spend more than needed", () => assert.equal(calculate("trail", 6).actions.length, 4));
test("negative budget", () => assert.deepEqual(calculate("trail", -4).actions, []));
