const test = require("node:test");
const assert = require("node:assert/strict");
const { forecast } = require("./model.js");
test("stages contribute separately to one quarterly target", () => {
  assert.deepEqual(
    forecast(
      [
        { amount: 80000, chance: 15 },
        { amount: 50000, chance: 50 },
        { amount: 30000, chance: 80 },
      ],
      75000,
    ),
    { open: 160000, contributions: [12000, 25000, 24000], expected: 61000, gap: 14000 },
  );
});
test("zero probability, certain deals, and cents", () => {
  const run = forecast(
    [
      { amount: 10, chance: 0 },
      { amount: 1, chance: 33 },
      { amount: 10, chance: 100 },
    ],
    10,
  );
  assert.equal(run.expected, 10.33);
  assert.equal(run.gap, -0.33);
  assert.equal(forecast([], 1).expected, 0);
});
test("invalid inputs", () => {
  assert.throws(() => forecast([{ amount: 5, chance: 105 }], 2), RangeError);
  assert.throws(() => forecast([{ amount: -1, chance: 50 }], 2), RangeError);
  assert.throws(() => forecast([], 0), RangeError);
});
