const test = require("node:test");
const assert = require("node:assert/strict");
const { react, roles } = require("./model.js");
test("independent topics can be removed with a second reaction", () => {
  const selected = react(["print"], "ink").active;
  assert.deepEqual(selected, ["print", "ink"]);
  assert.deepEqual(react(selected, "print").active, ["ink"]);
});
test("a time change requires explicit confirmation and preserves interests", () => {
  const active = ["print", "morning"];
  const result = react(active, "evening");
  assert.equal(result.status, "conflict");
  assert.deepEqual(result.active, active);
  assert.deepEqual(react(active, "evening", true).active, ["print", "evening"]);
  assert.deepEqual(active, ["print", "morning"]);
});
test("unknown roles and invalid initial combinations are rejected", () => {
  assert.equal(roles.length, 5);
  assert.throws(() => react([], "admin"));
  assert.throws(() => react(["morning", "evening"], "ink"));
});
