const test = require("node:test");
const assert = require("node:assert/strict");
const { queue, transition } = require("./model.js");
test("claim, resolve, reopen and reassign preserve ticket history", () => {
  const ticket = queue()[0];
  const claimed = transition(ticket, "claim", "Maple");
  const done = transition(claimed, "resolve", "Maple");
  const reopened = transition(done, "reopen", "Cedar");
  assert.equal(reopened.owner, null);
  assert.equal(reopened.status, "Open");
  assert.equal(transition(reopened, "claim", "Cedar").history.length, 5);
  assert.equal(ticket.status, "Open");
  assert.equal(done.category, "Venue");
});
test("a second desk cannot claim or close a claimed ticket", () => {
  const ticket = transition(queue()[0], "claim", "Maple");
  for (const action of ["claim", "resolve", "reopen"])
    assert.throws(() => transition(ticket, action, "Cedar"));
});
test("unknown desks and transitions are rejected", () => {
  assert.throws(() => transition(queue()[0], "claim", "Other"));
  assert.throws(() => transition(queue()[0], "resolve", "Cedar"));
});
