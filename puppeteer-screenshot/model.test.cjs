const test = require("node:test");
const assert = require("node:assert/strict");
const { clipPlan } = require("./model.js");
test("centers a wide crop in the illustrated viewport", () =>
  assert.deepEqual(clipPlan().clip, { x: 220, y: 145, width: 360, height: 210 }));
test("constrains offsets including full viewport clips", () => {
  assert.deepEqual(clipPlan("narrow", "square", 500, -1).clip, {
    x: 180,
    y: 0,
    width: 240,
    height: 240,
  });
  assert.equal(clipPlan("desktop", "full", 12, 3).clip.x, 0);
});
test("unknown shapes and fractional coordinates fail", () => {
  assert.throws(() => clipPlan("other"));
  assert.throws(() => clipPlan("desktop", "wide", 1.3));
});
