"use strict";
function walletHistory(cutoff = 6, filter = "all") {
  const movements = [
    ["08:15", "Art sale", 120],
    ["09:20", "Materials", -45],
    ["11:05", "Royalties", 60],
    ["12:45", "Studio rent", -90],
    ["14:10", "Workshop", 150],
    ["17:30", "Printing", -30],
  ];
  if (!Number.isInteger(cutoff) || cutoff < 0 || cutoff > movements.length)
    throw new RangeError("Choose a valid cutoff");
  if (!["all", "received", "sent"].includes(filter)) throw new Error("Unknown filter");
  const balances = [500],
    rows = [];
  let received = 0,
    sent = 0;
  for (const [time, label, amount] of movements.slice(0, cutoff)) {
    balances.push(balances.at(-1) + amount);
    const direction = amount > 0 ? "received" : "sent";
    if (amount > 0) received += amount;
    else sent -= amount;
    if (filter === "all" || filter === direction) rows.push({ time, label, amount });
  }
  return {
    rows,
    balances,
    received,
    sent,
    balance: balances.at(-1),
    visibleTotal: rows.reduce((sum, row) => sum + row.amount, 0),
  };
}
if (typeof module !== "undefined") module.exports = { walletHistory };
