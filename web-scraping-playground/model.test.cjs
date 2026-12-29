const test = require("node:test");
const assert = require("node:assert/strict");
const { selectorPlan, extractCatalog } = require("./model.js");
const card = (values) => ({
  querySelector: (key) => (values[key] ? { textContent: values[key] } : null),
});
const cards = [
  card({ ".name": " Fog ", ".price": "$18", ".old": "$24" }),
  card({ ".name": "Rain", ".price": "$15" }),
];
const root = {
  querySelectorAll: (selector) => (selector === ".product" ? cards : cards.slice(0, 1)),
};
test("maps the row and price selectors", () => {
  assert.equal(selectorPlan("stock").card, ".product.stock");
  assert.equal(extractCatalog(root, "sale", ".old").records[0].price, "$24");
});
test("each price is scoped to its own card", () => {
  const out = extractCatalog(root, "all", ".old");
  assert.equal(out.missing, 1);
  assert.deepEqual(out.records, [
    { name: "Fog", price: "$24" },
    { name: "Rain", price: null },
  ]);
});
test("only fixed selectors are accepted", () => {
  assert.throws(() => selectorPlan("other"));
  assert.throws(() => selectorPlan("stock", "body"));
  assert.equal(extractCatalog(root, "all", ".cost").missing, 2);
});
