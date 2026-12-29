const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () => assert.equal(calculate(600, 55, 40, 60).yes, 330));
test("quorum is binding", () => assert.equal(calculate(300, 100, 40, 50).pass, false));
test("exact approval threshold passes", () => assert.equal(calculate(600, 60, 60, 60).pass, true));
test("no votes cannot pass", () => assert.equal(calculate(0, 0, 0, 0).pass, false));
test("whole votes only", () => assert.throws(() => calculate(4.5, 50, 5, 50)));
