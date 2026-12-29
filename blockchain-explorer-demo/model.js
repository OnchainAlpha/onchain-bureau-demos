"use strict";
function sampleChain() {
  const records = [
    [
      4100,
      "08:00",
      [
        ["Market", "Studio", 120],
        ["Studio", "Supply", 45],
      ],
    ],
    [
      4101,
      "09:00",
      [
        ["Gallery", "Studio", 60],
        ["Studio", "Loft", 90],
      ],
    ],
    [
      4102,
      "10:00",
      [
        ["Class", "Studio", 150],
        ["Studio", "Press", 30],
      ],
    ],
  ];
  let serial = 0;
  return records.map(([height, time, items]) => ({
    height,
    time,
    transfers: items.map(([from, to, amount]) => ({
      id: "TX-" + String(++serial).padStart(2, "0"),
      from,
      to,
      amount,
    })),
  }));
}
function locateRecord(query) {
  const key = String(query).trim().toUpperCase().replace(/^#/, "");
  for (const block of sampleChain()) {
    const selected = block.transfers.find((tx) => tx.id === key);
    if (!selected && String(block.height) !== key) continue;
    const total = block.transfers.reduce((sum, tx) => sum + tx.amount, 0);
    return { block, selected: selected ?? block.transfers[0], total };
  }
  return null;
}
if (typeof module !== "undefined") module.exports = { sampleChain, locateRecord };
