const test = require("node:test");
const assert = require("node:assert/strict");
const { inspectChat } = require("./model.js");
const flags = (msg, options) => inspectChat(msg, options).map((r) => r.flag);
test("links and group pings can be disabled independently", () => {
  const text = "@here https://club.example";
  assert.deepEqual(flags(text), [true, true, false]);
  assert.deepEqual(flags(text, { links: false }), [true, false, false]);
  assert.deepEqual(flags(text, { broadcast: false }), [false, true, false]);
});
test("counts numeric tags once and skips email addresses", () => {
  assert.equal(flags("a@b.example @Ana <@!123>")[2], false);
  assert.equal(flags("@Ana <@!123> <@456>")[2], true);
});
test("a zero limit catches one direct mention, never an empty line", () => {
  assert.equal(flags("@Bo", { limit: 0 })[2], true);
  assert.ok(flags("").every((flag) => !flag));
  assert.throws(() => inspectChat("x", { limit: -1 }));
});
