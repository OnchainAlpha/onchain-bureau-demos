const test = require("node:test");
const assert = require("node:assert/strict");
const { pickupConversation } = require("./model.js");
test("both windows have separate instructions and support a change", () => {
  const r = pickupConversation(["hours", "pickup", "early"]);
  assert.match(r.draft, /front counter/);
  assert.match(pickupConversation(["pickup", "early", "change", "late"]).draft, /side counter/);
});
test("a human handoff ends the scripted options", () => {
  assert.equal(pickupConversation(["help"]).choices.length, 0);
  assert.throws(() => pickupConversation(["help", "early"]));
  assert.throws(() => pickupConversation(["early"]));
});
test("stop suppresses any draft or further response", () => {
  const r = pickupConversation(["pickup", "stop"]);
  assert.equal(r.draft, "");
  assert.equal(r.chat.at(-1).role, "shopper");
  assert.throws(() => pickupConversation(["stop", "pickup"]));
});
