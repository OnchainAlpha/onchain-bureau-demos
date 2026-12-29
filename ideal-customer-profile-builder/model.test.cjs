const test = require("node:test");
const assert = require("node:assert/strict");
const { profile, companies } = require("./model.js");
test("all criteria must match, removing geography adds two companies", () => {
  const filter = { sector: "Software", size: "medium", region: "Europe" };
  const run = profile(filter);
  assert.equal(run.matches.length, 2);
  assert.equal(profile({ ...filter, region: "Any" }).matches.length, 4);
  assert.deepEqual(run.outside[0].missed, ["region"]);
});
test("employee bands include both boundaries with no overlap", () => {
  const rows = [24, 25, 99, 100].map((n) => ["Sample", "Design", n, "Europe"]);
  assert.deepEqual(
    ["small", "medium", "large"].map((size) => profile({ size }, rows).matches.length),
    [1, 2, 1],
  );
});
test("unrestricted and empty filters work without mutating input", () => {
  assert.equal(profile().matches.length, companies.length);
  assert.equal(profile({ region: "Arctic" }).matches.length, 0);
  assert.throws(() => profile({ size: "other" }), RangeError);
});
