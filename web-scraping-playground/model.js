"use strict";
function selectorPlan(group = "all", price = ".price") {
  const choices = new Map([
    ["all", ".product"],
    ["stock", ".product.stock"],
    ["sale", ".product.sale"],
  ]);
  if (!choices.has(group) || ![".price", ".old", ".cost"].includes(price))
    throw new Error("Choose one of the catalog selectors.");
  return { card: choices.get(group), name: ".name", price };
}
function extractCatalog(root, group, price) {
  const plan = selectorPlan(group, price);
  const cards = Array.from(root.querySelectorAll(plan.card));
  const records = cards.map((card) => ({
    name: card.querySelector(plan.name)?.textContent.trim() || null,
    price: card.querySelector(plan.price)?.textContent.trim() || null,
  }));
  return { plan, cards, records, missing: records.filter((r) => r.price === null).length };
}
if (typeof module !== "undefined") module.exports = { selectorPlan, extractCatalog };
