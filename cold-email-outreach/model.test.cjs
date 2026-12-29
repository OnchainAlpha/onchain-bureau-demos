const test = require("node:test");
const assert = require("node:assert/strict");
const { composeEmail, sampleContext } = require("./model.js");

test("personalizes one email with a decline option", () => {
  const draft = composeEmail({ ...sampleContext(), name: "Rae", fact: "A new lab" });
  assert.match(draft, /Hi Rae,/);
  assert.match(draft, /A new lab\. I made/);
  assert.match(draft, /I’ll stop here/);
});
test("suppresses opted-out or unknown permission state", () => {
  for (const blocked of [true, null, undefined, "false"])
    assert.equal(composeEmail({ ...sampleContext(), blocked }), "");
});
test("incomplete fields are never rendered into copy", () => {
  for (const key of ["name", "sender", "fact", "offer"])
    assert.equal(composeEmail({ ...sampleContext(), [key]: " " }), "");
});
