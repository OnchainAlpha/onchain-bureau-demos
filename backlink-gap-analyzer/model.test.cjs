const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () =>
  assert.equal(
    calculate("atlas.example", "atlas.example\nkite.example", "kite.example", true).shared,
    1,
  ));
test("host variants collapse and retain subdomains", () => {
  const r = calculate(
    "atlas.example",
    "https://Atlas.example/guide\nwww.atlas.example\nwww.atlas.example.",
    "",
  );
  assert.equal(r.covered, 1);
  assert.equal(r.gaps.length, 1);
  assert.equal(r.gaps[0].domain, "www.atlas.example");
});
test("shared gaps first", () => {
  const r = calculate("", "alpha.example\nzeta.example", "zeta.example\nbeta.example");
  assert.equal(r.gaps.length, 3);
  assert.equal(r.gaps[0].source, "A + B");
  assert.equal(r.gaps[0].domain, "zeta.example");
});
test("a covered host cannot be a shared gap", () => {
  const r = calculate("kite.example", "kite.example", "kite.example\nother.example", true);
  assert.equal(r.gaps.length, 0);
  assert.equal(r.shared, 0);
  assert.equal(r.covered, 1);
});
test("invalid lines keep list and line numbers", () => {
  assert.deepEqual(calculate("bad", "good.example\nnot valid", "ftp://tide.example").invalid, [
    "Your site 1",
    "A 2",
    "B 1",
  ]);
});
test("empty input", () => assert.equal(calculate("", "", "").gaps.length, 0));
