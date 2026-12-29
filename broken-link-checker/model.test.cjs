const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () => assert.equal(calculate("/kit 404\n/map 301").missing, 1));
test("separates client and server responses from missing pages", () => {
  const r = calculate("/a 403\n/b 500\n/c 404\n/d 410");
  assert.equal(r.missing, 2);
  assert.deepEqual(
    r.review.map((e) => e.kind),
    ["Missing", "Missing", "Server", "Client"],
  );
});
test("success and unchanged need no review", () =>
  assert.equal(calculate("/a 204\n/b 304").review.length, 0));
test("bad rows are excluded", () =>
  assert.deepEqual(
    calculate("//bad 200\nfile:///path 404\n/a 600\n/b 2xx\n/a\nhttps://fern.example/path 404")
      .invalid,
    [1, 2, 3, 4, 5],
  ));
test("repeated observations remain distinct", () =>
  assert.equal(calculate("/path 301\n/path 302").review.length, 2));
test("no input", () => assert.deepEqual(calculate("\n").entries, []));
