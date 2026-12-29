const test = require("node:test");
const assert = require("node:assert/strict");
const { rank, opportunities } = require("./model.js");
test("changing fit changes which opportunity comes first", () => {
  assert.deepEqual(
    rank(opportunities, [50, 30, 20]).map((r) => r.score),
    [74, 68, 66],
  );
  assert.equal(rank(opportunities, [0, 30, 20])[0].name, "Drift");
});
test("scaling all weights and ties preserve order", () => {
  assert.deepEqual(rank(opportunities, [5, 3, 2]), rank(opportunities, [50, 30, 20]));
  assert.deepEqual(
    rank(opportunities, [1, 1, 1]).map((r) => r.name),
    ["Drift", "Elm", "Harbor"],
  );
});
test("empty or invalid weights", () => {
  assert.deepEqual(rank(opportunities, [0, 0, 0]), []);
  assert.throws(() => rank(opportunities, [1, -1, 1]), RangeError);
  assert.throws(() => rank([{ ratings: [1, 6, 3] }], [1, 1, 1]), RangeError);
});
