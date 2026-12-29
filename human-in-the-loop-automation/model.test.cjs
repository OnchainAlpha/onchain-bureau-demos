const test = require("node:test");
const assert = require("node:assert/strict");
const { start, transition } = require("./model.js");
test("editing removes approval even when the previous wording returns", () => {
  const initial = start();
  const approved = transition(initial, { type: "approve", revision: 1 });
  assert.equal(approved.status, "approved");
  const edited = transition(approved, { type: "edit", text: initial.text + " " });
  assert.equal(edited.snapshot, null);
  assert.equal(edited.revision, 2);
  assert.equal(transition(edited, { type: "edit", text: initial.text }).status, "draft");
  assert.equal(initial.status, "review");
});
test("a stale decision cannot approve the next version", () => {
  const edited = transition(start(), { type: "edit", text: "Short exercise." });
  const current = transition(edited, { type: "review", revision: 2 });
  assert.throws(() => transition(current, { type: "approve", revision: 1 }), /stale/);
  assert.equal(transition(current, { type: "approve", revision: 2 }).status, "approved");
});
test("requests for changes and blank drafts block decisions", () => {
  const changes = transition(start(), { type: "changes", revision: 1 });
  assert.throws(() => transition(changes, { type: "approve", revision: 1 }));
  const blank = transition(changes, { type: "edit", text: "   " });
  assert.throws(() => transition(blank, { type: "review", revision: 2 }));
});
test("same text is a no-op, different snapshots cannot be approved", () => {
  const state = start();
  assert.equal(transition(state, { type: "edit", text: state.text }), state);
  assert.throws(() =>
    transition({ ...state, snapshot: "different" }, { type: "approve", revision: 1 }),
  );
});
