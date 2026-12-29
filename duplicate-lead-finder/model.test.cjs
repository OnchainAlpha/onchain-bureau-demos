const test = require("node:test");
const assert = require("node:assert/strict");
const { inspect, sample } = require("./model.js");
test("domain conflicts and missing cities stay out of candidate groups", () => {
  const result = inspect(sample());
  assert.deepEqual(
    result.candidates.map((group) => group.map((r) => r.id)),
    [[1, 2]],
  );
  assert.deepEqual(result.review.map((r) => r.reason).sort(), [
    "Conflicting domains",
    "Missing company or city",
  ]);
  assert.deepEqual(
    result.separate.map((r) => r.id),
    [5, 7, 8],
  );
});
test("consistent details produce three independent candidate groups", () => {
  const result = inspect(sample("frosttide.example", "Lime Bay"));
  assert.equal(result.candidates.length, 3);
  assert.equal(result.review.length, 0);
  assert.deepEqual(
    result.separate.map((r) => r.id),
    [7, 8],
  );
});
test("different cities stay distinct and missing domains never confirm a match", () => {
  const rows = [
    ["A", "One", "a.example"],
    ["A", "Two", "a.example"],
    ["A", "One", ""],
  ];
  assert.equal(inspect(rows).review[0].reason, "Missing domain");
  assert.equal(inspect(rows).separate.length, 1);
});
test("all rows in a repeated group stay together", () => {
  const record = ["Reedloom", "Lime Bay", "reedloom.example"];
  assert.equal(inspect([record, record, record]).candidates[0].length, 3);
});
