const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () => assert.equal(calculate().ready, 1));
test("review requires exact text", () =>
  assert.equal(calculate([{ caption: "Draft!", approved: "Draft", rights: true }]).held, 1));
test("missing rights and empty captions hold", () =>
  assert.equal(
    calculate([
      { caption: "Test", approved: "Test", rights: false },
      { caption: "  ", approved: "  ", rights: true },
    ]).held,
    2,
  ));
test("edits clear review even after a revert", () => {
  const old = { caption: "A", rights: true, approved: "A" };
  const edited = calculate.revise(old, "B", true);
  assert.equal(calculate.revise(edited, "A", true).approved, null);
});
