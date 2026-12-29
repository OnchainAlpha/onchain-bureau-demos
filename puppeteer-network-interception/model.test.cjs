const test = require("node:test");
const assert = require("node:assert/strict");
const { modelRequests } = require("./model.js");
test("unchanged assets preserve the baseline", () => {
  const r = modelRequests();
  assert.equal(r.before, 500);
  assert.equal(r.total, 500);
  assert.equal(r.counts.keep, 6);
});
test("two placeholders differ from two blocks", () => {
  const blocked = modelRequests("images");
  assert.equal(blocked.counts.block, 2);
  assert.equal(blocked.saved, 420);
  assert.equal(modelRequests("mock").total, 84);
});
test("independent font rule and mutually exclusive results", () => {
  const r = modelRequests("mock", true);
  assert.equal(r.total, 44);
  assert.deepEqual(r.counts, { keep: 3, block: 1, mock: 2 });
  assert.throws(() => modelRequests("invalid"));
});
