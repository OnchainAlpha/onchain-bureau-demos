const test = require("node:test");
const assert = require("node:assert/strict");
const { simulate } = require("./model.js");
test("a complete workflow stops at human review", () => {
  assert.equal(simulate().status, "Ready for human review");
  assert.equal(simulate({ task: "partner" }).steps.length, 5);
  assert.equal(simulate({ editor: false }).steps.length, 3);
});
test("no evidence or skipped check prevents handoff", () => {
  for (const opts of [{ source: false }, { research: false }])
    assert.equal(simulate(opts).status, "Evidence required");
  assert.equal(simulate({ check: false }).status, "Fact check required");
});
test("stop before exceeding the cap", () => {
  const run = simulate({ budget: 2 });
  assert.equal(run.steps.length, 2);
  assert.equal(run.status, "Budget exhausted");
  assert.throws(() => simulate({ budget: 0 }));
  assert.throws(() => simulate({ task: "toString" }));
});
