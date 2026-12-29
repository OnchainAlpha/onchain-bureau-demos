const test = require("node:test");
const assert = require("node:assert/strict");
const { routeSupport } = require("./model.js");

const base = { day: 4, hour: 16, topic: "access", human: false, optOut: false };
test("opening and closing follow the studio clock", () => {
  assert.equal(routeSupport({ ...base, hour: 8 }).next, "Friday 09:00");
  assert.equal(routeSupport({ ...base, hour: 9 }).next, "Now");
  assert.equal(routeSupport({ ...base, hour: 17 }).next, "Monday 09:00");
  assert.equal(routeSupport({ ...base, day: 6 }).next, "Monday 09:00");
});
test("the handoff rule overrides the topic, while opt-out overrides both", () => {
  assert.equal(routeSupport(base).queue, "Information desk");
  assert.equal(routeSupport({ ...base, topic: "booking" }).queue, "Booking desk");
  for (const changes of [{ topic: "billing" }, { human: true }])
    assert.equal(routeSupport({ ...base, ...changes }).queue, "Human support");
  assert.equal(routeSupport({ ...base, human: true, optOut: true }).queue, null);
});
test("invalid settings never silently enable a queue", () => {
  for (const bad of [{ hour: 24 }, { day: -1 }, { optOut: null }, { topic: "unknown" }])
    assert.throws(() => routeSupport({ ...base, ...bad }));
});
