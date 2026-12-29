const test = require("node:test");
const assert = require("node:assert/strict");
const { weekMix, sampleWeek } = require("./model.js");
test("weekends are optional and preserved", () => {
  const week = sampleWeek();
  assert.equal(weekMix(week).total, 5);
  assert.equal(weekMix(week, true).total, 7);
  assert.equal(weekMix(week, true).counts.get("YouTube"), 2);
  assert.deepEqual(week, sampleWeek());
});
test("blank days are open, edits change the mix", () => {
  const week = sampleWeek();
  week[0].idea = " ";
  week[4].channel = "X";
  const { total, counts } = weekMix(week);
  assert.equal(total, 4);
  assert.equal(counts.get("X"), 2);
  assert.equal(counts.size, 3);
});
test("a week needs seven days", () => assert.throws(() => weekMix([])));
