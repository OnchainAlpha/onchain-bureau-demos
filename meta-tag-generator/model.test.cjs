const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () =>
  assert.equal(calculate("Maps", "Local walks", "https://trail.example/").count, 7));
test("escape markup", () =>
  assert.ok(calculate("<a>", "Maps & routes", "https://a.example").text.includes("&lt;a&gt;")));
test("escape quotes", () =>
  assert.match(calculate("a", '"Walk"', "https://a.example/").text, /&quot;Walk&quot;/));
test("reject non-web URL", () => assert.equal(calculate("a", "b", "data:,a").text, ""));
test("optional tags", () =>
  assert.equal(calculate("a", "b", "https://example.com", false).count, 3));
