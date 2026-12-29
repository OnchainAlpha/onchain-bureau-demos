const test = require("node:test");
const assert = require("node:assert/strict");
const { parseSubmission, sampleSubmission } = require("./model.js");

test("extracts a labeled submission and multiline question", () => {
  const r = parseSubmission(sampleSubmission());
  assert.equal(r.permission, "Yes for one reply");
  assert.equal(r.hold, false);
  assert.equal(r.fields.email[0], "events@lumen.example");
  assert.ok(r.fields.message[0].includes("\nPlease include"));
});
test("no in a dedicated field overrides yes and repeated yes stays on hold", () => {
  for (const value of ["Yes", "No", "Unknown"]) {
    const r = parseSubmission(sampleSubmission() + "\nReply permission: " + value);
    assert.equal(r.hold, true);
    assert.equal(r.warnings.length, 1);
  }
  assert.equal(
    parseSubmission(sampleSubmission() + "\nReply permission: No").permission,
    "Declined",
  );
});
test("ambiguous or missing choices never imply permission", () => {
  const base = "Email: events@lumen.example\nMessage: Yes, please reply!";
  assert.equal(parseSubmission(base).permission, "Not recorded");
  assert.equal(parseSubmission(base + "\nReply permission: Maybe").hold, true);
  assert.equal(parseSubmission("Reply permission: Yes").hold, true);
  assert.equal(parseSubmission(sampleSubmission() + "\nconstructor: x").hold, true);
});
test("indented permission stays inside the message", () => {
  const report = parseSubmission(
    "Email: info@studio.example\nMessage: Test\n Reply permission: Yes",
  );
  assert.equal(report.permission, "Not recorded");
  assert.equal(report.hold, true);
  assert.deepEqual(report.fields.message, ["Test\nReply permission: Yes"]);
});
test("a conflicting indented line forces review", () => {
  for (const submission of [
    sampleSubmission() + "\n Reply permission: No",
    "Email: info@studio.example\nReply permission: Yes\nMessage: Test\n\tReply permission: No",
  ]) {
    const report = parseSubmission(submission);
    assert.equal(report.hold, true);
    assert.match(report.warnings.join(" "), /indentation/);
  }
});
test("ordinary message continuations may contain colons", () => {
  const report = parseSubmission(
    "Email: info@studio.example\nMessage: Workshop\n Starts at 09:00\nReply permission: Yes",
  );
  assert.equal(report.hold, false);
  assert.deepEqual(report.fields.message, ["Workshop\nStarts at 09:00"]);
});
