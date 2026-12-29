const test = require("node:test");
const assert = require("node:assert/strict");
const { preview, template } = require("./model.js");
const state = { member: "Sprig", credit: true, permission: true };
test("both rules are required before review", () => {
  assert.equal(preview({ ...state, permission: false }).key, null);
  const result = preview(state);
  assert.match(result.copy, /Sprig/);
  assert.equal(result.status, "Ready for review");
});
test("a review belongs to one member and one exact draft", () => {
  const reviewed = preview(state).key;
  assert.equal(preview({ ...state, reviewed }).status, "Wording reviewed");
  for (const change of [{ member: "Pebble" }, { wording: template + " " }])
    assert.equal(preview({ ...state, ...change, reviewed }).status, "Ready for review");
});
test("opting out suppresses all content and overrides review", () => {
  const run = preview({ ...state, optedOut: true, reviewed: preview(state).key });
  assert.equal(run.copy, "");
  assert.equal(run.status, "Opted out");
  assert.equal(run.key, null);
});
test("blank and unknown placeholders cannot be reviewed", () => {
  for (const wording of [" ", "{unknown}", "{member"])
    assert.equal(preview({ ...state, wording }).status, "Check the template");
});
