const test = require("node:test");
const assert = require("node:assert/strict");
const { scheduleGrid } = require("./model.js");

test("matches browser types and avoids overlapping sessions", () => {
  const plan = scheduleGrid(2, 1, 8);
  assert.equal(plan.finish, 9);
  assert.equal(plan.assigned, 5);
  for (const slot of plan.slots)
    for (const [i, job] of slot.jobs.entries()) {
      assert.equal(job.browser, slot.browser);
      assert.equal(job.start, i === 0 ? 0 : slot.jobs[i - 1].end);
    }
  assert.equal(plan.slots[1].jobs[1].id, "E");
});
test("a missing browser leaves requests outside the schedule", () => {
  const plan = scheduleGrid(1, 0, 8);
  assert.deepEqual(
    plan.unassigned.map((j) => j.id),
    ["B", "D"],
  );
  assert.equal(plan.finish, 15);
  assert.equal(scheduleGrid(0, 0, 8).assigned, 0);
});
test("adjusts durations and rejects invalid capacities", () => {
  assert.equal(scheduleGrid(1, 1, 15).finish, 22);
  assert.throws(() => scheduleGrid(-1, 1, 1));
  assert.throws(() => scheduleGrid(1, 1, 0));
});
