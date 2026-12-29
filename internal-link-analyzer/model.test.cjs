const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () => assert.equal(calculate("/ /map\n/map /\n/news").unlinked, 1));
test("fragment variants and repeats share a single source", () => {
  const r = calculate("/ /p#1\n/ /p#2\n/p /p#3");
  assert.equal(r.edges, 1);
  assert.equal(r.self, 1);
  assert.equal(r.repeated, 1);
});
test("inventory includes isolated pages and sources", () => {
  const r = calculate("/old\n/ /new");
  assert.equal(r.pages.length, 3);
  assert.equal(r.unlinked, 2);
});
test("skip external URLs and partially malformed rows", () => {
  const r = calculate("/ https://other.example\n//other.example /\n/a /b /c");
  assert.deepEqual(r.invalid, [1, 2, 3]);
  assert.equal(r.pages.length, 0);
});
test("preserve case queries and trailing slashes", () => {
  assert.equal(calculate("/ /page\n/ /page/\n/ /Page\n/ /page?q=1").edges, 4);
});
test("counts unique parents", () =>
  assert.equal(calculate("/a /t\n/b /t").pages.at(-1).inbound, 2));
