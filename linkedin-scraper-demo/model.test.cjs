const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () =>
  assert.equal(
    calculate("Clay Atlas\nDesign · Leeds\n2-10 employees", "design").rows[0].city,
    "Leeds",
  ));
test("rejects reversed bounds", () =>
  assert.deepEqual(calculate("Company\nDesign · York\n50–2 employees").invalid, [1]));
test("bound must fit", () =>
  assert.equal(calculate("Company\nDesign · York\n11-51 employees", "", true).rows.length, 0));
test("count multiple cards", () =>
  assert.equal(
    calculate("A\r\nDesign · York\r\n1-50 employees\r\n\r\nB\nDesign · Bath\n4-10 employees").rows
      .length,
    2,
  ));
test("blank input", () => assert.equal(calculate("").total, 0));
