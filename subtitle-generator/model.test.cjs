const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () =>
  assert.equal(calculate("0-2 Intro\n2-4 Details", 2).active, "Details"));
test("reject overlaps", () => assert.throws(() => calculate("0-3 One\n2-4 Two"), /Overlap/));
test("output has valid SRT timestamps", () =>
  assert.equal(
    calculate("3599.02-3600.001 Hi").srt,
    "1\r\n00:59:59,020 --> 01:00:00,001\r\nHi\r\n",
  ));
test("end timestamp is excluded", () => assert.equal(calculate("0-1.1 Test", 1.1).active, ""));
test("empty or negative duration", () => {
  assert.throws(() => calculate(""));
  assert.throws(() => calculate("2-1 Test"));
});
