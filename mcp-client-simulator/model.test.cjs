const test = require("node:test");
const assert = require("node:assert/strict");
const { initializeSession } = require("./model.js");

test("the reply uses the request ID and the final notification omits it", () => {
  const { trace, methods } = initializeSession(["resources", "tools", "tools"]);
  assert.equal(trace[0].method, "initialize");
  assert.equal(trace[0].id, trace[1].id);
  assert.equal(trace[2].method, "notifications/initialized");
  assert.equal("id" in trace[2], false);
  assert.deepEqual(methods, ["tools/list", "resources/list"]);
});
test("unsupported versions stop before notification", () => {
  const session = initializeSession(["tools"], true);
  assert.equal(session.trace.length, 2);
  assert.equal(session.ready, false);
  assert.deepEqual(session.methods, []);
});
test("an empty feature list can initialize but unknown capabilities fail", () => {
  assert.equal(initializeSession([]).ready, true);
  assert.throws(() => initializeSession(["unknown"]));
});
