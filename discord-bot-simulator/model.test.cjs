const test = require("node:test");
const assert = require("node:assert/strict");
const { dispatch } = require("./model.js");
test("teams keep every member and distribute extras first", () => {
  assert.equal(dispatch(" /TEAMS  17 4 ").message, "Team sizes · 5 / 4 / 4 / 4");
  assert.equal(dispatch("/teams 8 8").ok, true);
});
test("rejects missing, extra, malformed and impossible arguments", () => {
  for (const input of [
    "/teams 8",
    "/teams 4 2 3",
    "/teams 8 1.5",
    "/teams 3 4",
    "/teams 61 2",
    "/session constructor",
    "/help now",
  ])
    assert.equal(dispatch(input).ok, false);
});
test("known days are case insensitive and unknown commands fall back", () => {
  assert.match(dispatch("/session Sunday").message, /Print lab/);
  assert.equal(dispatch("/help").ok, true);
  assert.equal(dispatch("/other").handler, "Fallback");
});
