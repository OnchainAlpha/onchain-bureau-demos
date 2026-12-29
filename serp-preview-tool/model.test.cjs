const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () =>
  assert.equal(
    calculate("Trail notes", "https://trails.example", "Map and guide").titleLength,
    11,
  ));
test("escape markup", () => {
  const r = calculate("</title> & maps", "url", '"<tour>"');
  assert.ok(r.tags.includes("&lt;/title&gt; &amp; maps"));
  assert.ok(r.tags.includes("&quot;&lt;tour&gt;&quot;"));
});
test("trim outer spaces", () =>
  assert.equal(calculate("  walk  ", "  path ", "  x ").address, "path"));
test("count code points", () => assert.equal(calculate("A🌊", "", "🚩").titleLength, 2));
test("empty values", () => assert.equal(calculate().descriptionLength, 0));
test("address is absent from markup", () =>
  assert.ok(!calculate("Hi", "https://trails.example", "Text").tags.includes("trails.example")));
