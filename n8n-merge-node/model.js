"use strict";
function sampleLists(extra = false) {
  const orders = [
    { order: "A1", sku: "Ink", batch: "N4" },
    { order: "A2", sku: "Paper", batch: "P2" },
    { order: "A3", sku: "Pen", batch: "C7" },
    { order: "A4", sku: "Clip", batch: "D5" },
  ];
  const storage = [
    { sku: "Ink", batch: "N4", shelf: "North" },
    { sku: "Paper", batch: "P3", shelf: "South" },
    { sku: "Pen", batch: "C7", shelf: "East" },
  ];
  if (extra) storage.push({ sku: "Ink", batch: "N4", shelf: "West" });
  return { orders, storage };
}
function combineLists(orders, storage, key = "sku", enrich = false) {
  if (!["sku", "batch"].includes(key) || typeof enrich !== "boolean")
    throw new Error("Choose SKU or batch and an output type");
  const rows = [],
    unmatched = [];
  for (const item of orders) {
    const value = item[key];
    const matches = storage.filter(
      (slot) => typeof value === "string" && value.trim() && value === slot[key],
    );
    if (!matches.length) {
      unmatched.push(item.order);
      if (enrich) rows.push({ order: item.order, value, shelf: null });
    }
    for (const slot of matches) rows.push({ order: item.order, value, shelf: slot.shelf });
  }
  return { rows, unmatched };
}
if (typeof module !== "undefined") module.exports = { sampleLists, combineLists };
