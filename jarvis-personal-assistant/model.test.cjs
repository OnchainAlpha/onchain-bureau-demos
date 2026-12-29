const { test } = require("node:test");
const assert = require("node:assert/strict");
const { startSession, planSession, runCommand } = require("./model.js");

test("fit tasks by list order and show unused time", () => {
  const { scheduled, deferred, left } = planSession(startSession());
  assert.deepEqual(
    scheduled.map((t) => t.start),
    [0, 10],
  );
  assert.equal(deferred[0].id, 3);
  assert.equal(left, 5);
});

test("skip oversized tasks and preserve the original list", () => {
  const state = startSession();
  const short = runCommand(state, "PLAN 25m");
  assert.deepEqual(
    planSession(short).scheduled.map((t) => t.id),
    [1, 3],
  );
  assert.equal(state.minutes, 45);
});

test("add, finish and reopen tasks without duplicating them", () => {
  const state = runCommand(startSession(), "add 5m Check the file");
  assert.equal(planSession(state).left, 0);
  const completed = runCommand(state, "done 4");
  assert.equal(planSession(completed).left, 5);
  assert.deepEqual(runCommand(completed, "reopen 4"), state);
});

test("invalid inputs do not change the plan", () => {
  for (const command of [
    "plan 0m",
    "plan 500m",
    "done 55",
    "add 2m",
    "call someone",
    "plan 5m later",
  ]) {
    assert.throws(() => runCommand(startSession(), command));
  }
});
