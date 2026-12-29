const test = require("node:test");
const assert = require("node:assert/strict");
const { allocate } = require("./model.js");
test("default packing preserves full history and two passages", () => {
  const run = allocate();
  assert.equal(run.keptHistory, 1400);
  assert.equal(run.keptPassages, 2);
  assert.equal(run.free, 172);
});
test("prioritizing passages trims optional history first", () => {
  const run = allocate({ passagesFirst: true });
  assert.equal(run.keptPassages, 5);
  assert.equal(run.keptHistory, 222);
  assert.equal(run.free, 0);
});
test("mandatory overflow and exact fit are distinct", () => {
  assert.deepEqual(allocate({ windowSize: 2048, reply: 2048 }), { fits: false, shortfall: 600 });
  assert.equal(allocate({ windowSize: 1624 }).free, 0);
  assert.throws(() => allocate({ history: -1 }), RangeError);
});
test("every token is accounted for across priorities", () => {
  for (const windowSize of [2048, 4096, 8192])
    for (const passagesFirst of [true, false]) {
      const r = allocate({ windowSize, passagesFirst });
      assert.equal(r.prompt + r.reply + r.keptHistory + r.passageTokens + r.free, windowSize);
    }
});
