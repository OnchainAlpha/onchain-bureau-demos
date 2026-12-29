const test = require("node:test");
const assert = require("node:assert/strict");
const { route, specialists } = require("./model.js");
test("specialists receive distinct matching terms", () => {
  assert.equal(route("Verify sources").destination, "Researcher");
  assert.equal(route("Draft and proofread").destination, "Editor");
  assert.equal(route("Chart and count").destination, "Analyst");
});
test("ties always fall back", () => {
  const run = route("Draft, edit, compare and chart");
  assert.equal(run.destination, "Human review");
  assert.match(run.reason, /tie/);
});
test("repetition and substrings cannot cross the threshold", () => {
  assert.equal(route("DRAFT draft!").destination, "Human review");
  assert.equal(route("DRAFT draft!", 1).destination, "Editor");
  assert.match(route("redrafting").reason, /No specialist/);
  assert.throws(() => route("draft", 0), RangeError);
});
