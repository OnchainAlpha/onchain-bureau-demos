const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () =>
  assert.equal(calculate("1-5", "09:30", "2026-01-09T10:00").expression, "30 9 * * 1-5"));
test("skip weekends", () =>
  assert.equal(calculate("1-5", "09:30", "2026-01-09T10:00").dates[0], "2026-01-12T09:30"));
test("exclude the starting instant and handle leap day", () =>
  assert.equal(calculate("*", "09:30", "2024-02-28T09:30").dates[0], "2024-02-29T09:30"));
test("reject malformed input", () =>
  assert.throws(() => calculate("5", "29:00", "2024-02-28T09:30")));
test("reject invalid date", () => assert.throws(() => calculate("*", "08:00", "2026-02-29T12:00")));
