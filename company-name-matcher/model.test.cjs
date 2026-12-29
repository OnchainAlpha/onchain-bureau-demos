const test = require("node:test");
const assert = require("node:assert/strict");
const { compare, normalize, endings } = require("./model.js");
test("legal suffixes and punctuation normalize together", () => {
  assert.equal(compare("Reed-Loom, L.L.C.", "REED LOOM Ltd.").status, "candidate");
  assert.equal(compare("Reed-Loom, L.L.C.", "REED LOOM Ltd.", false).status, "different");
  assert.deepEqual(normalize("Dawn Isle Co., Ltd.").removed, ["co", "ltd"]);
});
test("whole words preserve meaningful parts and numbers", () => {
  assert.equal(normalize("Co Harbor 21").key, "co harbor 21");
  assert.equal(compare("Dawn & Elm", "Dawn and Elm").status, "candidate");
  assert.equal(compare("Cedar Hill", "Cedar Hills").difference, 1);
  assert.equal(compare("Cedar Hill", "Cedar Hill West").difference, 2);
});
test("empty labels cannot match", () => {
  assert.equal(compare("LLC", "Ltd").status, "incomplete");
  assert.equal(compare("", "").status, "incomplete");
  assert.ok(endings.includes("llc"));
});
