const test = require("node:test");
const assert = require("node:assert/strict");
const { classifyComment } = require("./model.js");
test("single topics produce separate review drafts", () => {
  assert.match(classifyComment("HOW MUCH?").draft, /35/);
  assert.match(classifyComment("What time?").draft, /noon/);
  assert.equal(classifyComment("Timeless!").draft, "");
});
test("opt-out wins over a matched question", () => {
  for (const text of [
    "Please stop. What time?",
    "Don't reply about the price",
    "unsubscribe",
    "opt out",
  ]) {
    const r = classifyComment(text);
    assert.equal(r.state, "Opt-out");
    assert.equal(r.draft, "");
  }
});
test("missing, mixed and private requests stay on hold", () => {
  for (const text of ["", "Nice flowers", "Time and price?", "DM me the fee"])
    assert.equal(classifyComment(text).draft, "");
  assert.throws(() => classifyComment(null));
});
test("opt-out phrases override both the topic and any contact method", () => {
  for (const text of ["Please opt me out. What time?", "What price? Opt us out of emails."]) {
    assert.equal(classifyComment(text).state, "Opt-out");
    assert.equal(classifyComment(text).draft, "");
  }
});
test("private follow-up requests never receive a public draft", () => {
  for (const text of ["Price? Please email me.", "What time? Call me", "DMs for the fee?"]) {
    assert.equal(classifyComment(text).state, "Human review");
    assert.equal(classifyComment(text).draft, "");
  }
});
