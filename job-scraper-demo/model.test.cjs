const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () =>
  assert.equal(calculate("Designer\nPaint Desk · Remote\n$60,000 - $80,000").rows[0].high, 80000));
test("reject reversed ranges", () =>
  assert.deepEqual(calculate("Job\nA · Hybrid\n$90 - $80").invalid, [1]));
test("floor means low end", () =>
  assert.equal(calculate("Job\nA · Hybrid\n$70 - $80", 75).rows.length, 0));
test("remote filter", () =>
  assert.equal(calculate("Job\nA · Hybrid\n$70 - $80", 70, true).rows.length, 0));
test("reject malformed commas", () =>
  assert.equal(calculate("Job\nA · Remote\n$10,00 - $80").invalid.length, 1));
