const test = require("node:test");
const assert = require("node:assert/strict");
const { checkEmail } = require("./model.js");

test("plus tags and subdomains are supported without rewriting the input", () => {
  const report = checkEmail("desk+press@EU.workshop.example");
  assert.equal(report.passes, true);
  assert.equal(report.parts[1], "EU.workshop.example");
});
test("rejects malformed or ambiguous structure", () => {
  for (const value of [
    "",
    "a@@b.example",
    "a..b@lumen.example",
    " a@lumen.example",
    "@studio.example",
    "a@",
    "a@-studio.example",
    "a@x..example",
    "a@x.",
    "a@local",
  ])
    assert.equal(checkEmail(value).passes, false);
  assert.equal(checkEmail("a@@b.example").parts, null);
});
test("length checks apply to mailbox and domain labels", () => {
  assert.equal(checkEmail("a".repeat(64) + "@lumen.example").passes, true);
  assert.equal(checkEmail("a".repeat(65) + "@lumen.example").passes, false);
  assert.equal(checkEmail("a@" + "b".repeat(64) + ".example").passes, false);
  assert.throws(() => checkEmail(1));
});
