const test = require("node:test");
const assert = require("node:assert/strict");
const { bookingTest } = require("./model.js");

const target = { session: "afternoon", kit: true };
test("cost and both checks come from the actual form", () => {
  assert.deepEqual(bookingTest(target, { session: "morning", kit: false }), {
    sessionOK: false,
    kitOK: false,
    passed: 0,
    total: 20,
  });
  assert.equal(bookingTest(target, target).total, 30);
});
test("a single change fails only its own check", () => {
  const r = bookingTest(target, { ...target, kit: false });
  assert.ok(r.sessionOK);
  assert.equal(r.kitOK, false);
  assert.equal(r.passed, 1);
});
test("bad session or checkbox values are rejected", () => {
  assert.throws(() => bookingTest(target, { session: "other", kit: true }));
  assert.throws(() => bookingTest({ ...target, kit: "yes" }, target));
});
