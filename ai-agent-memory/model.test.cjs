const test = require("node:test");
const assert = require("node:assert/strict");
const { search, notes } = require("./model.js");
test("freshness can reorder documents without admitting unrelated items", () => {
  const q = "workshop venue capacity";
  assert.equal(search(q)[0].score, 0.875);
  assert.equal(search(q, 75)[0].title, "Room update");
  assert.equal(search(q, 100).length, 3);
});
test("whole words ignore punctuation, case, and duplicates", () => {
  assert.deepEqual(search("VENUE, venue!"), search("venue"));
  assert.deepEqual(search("shop"), []);
  assert.deepEqual(search("..."), []);
});
test("ties prefer recent notes and future dates are rejected", () => {
  assert.equal(search("venue", 0)[0].title, "Room update");
  assert.throws(() => search("venue", 101), RangeError);
  assert.throws(() => search("venue", 10, [{ text: "venue", age: -1 }]), RangeError);
});
