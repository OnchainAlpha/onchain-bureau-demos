const test = require("node:test");
const assert = require("node:assert/strict");
const { sequencePlan, samplePlan } = require("./model.js");

test("weekend adjustment carries into later steps", () => {
  const rows = sequencePlan(samplePlan());
  assert.deepEqual(
    rows.map((r) => r.day),
    ["Thursday", "Monday", "Friday"],
  );
  assert.deepEqual(
    rows.map((r) => r.offset),
    [0, 4, 8],
  );
  assert.deepEqual(
    sequencePlan({ ...samplePlan(), weekdays: false }).map((r) => r.offset),
    [0, 2, 6],
  );
  assert.equal(sequencePlan({ ...samplePlan(), start: 6 })[0].moved, 1);
});
test("a reply, pause or opt-out removes later steps", () => {
  for (const [event, n] of [
    ["reply", 1],
    ["late", 2],
    ["pause", 1],
    ["blocked", 0],
  ])
    assert.equal(sequencePlan({ ...samplePlan(), event }).length, n);
});
test("unrecognized events and impossible intervals fail", () => {
  for (const bad of [
    { start: -1 },
    { last: 0 },
    { gap: 31 },
    { event: "other" },
    { weekdays: "yes" },
  ])
    assert.throws(() => sequencePlan({ ...samplePlan(), ...bad }));
});
