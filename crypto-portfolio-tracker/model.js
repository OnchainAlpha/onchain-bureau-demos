"use strict";
function revalue(moves) {
  const holdings = [
    ["Ember", 250, 2000],
    ["Brook", 600, 500],
    ["Reed", 100, 2000],
  ];
  if (!Array.isArray(moves) || moves.length !== holdings.length)
    throw new TypeError("Provide one percentage per holding");
  const rows = holdings.map(([name, units, startPrice], i) => {
    const move = moves[i];
    if (!Number.isInteger(move) || Math.abs(move) > 50)
      throw new RangeError("Choose a whole percent from -50 to 50");
    const endPrice = (startPrice * (100 + move)) / 100;
    const change = units * (endPrice - startPrice);
    return { name, units, startPrice, endPrice, move, change };
  });
  const opening = rows.reduce((sum, row) => sum + row.startPrice * row.units, 0);
  const change = rows.reduce((sum, row) => sum + row.change, 0);
  return { rows, opening, change, total: opening + change, percent: (change / opening) * 100 };
}
if (typeof module !== "undefined") module.exports = { revalue };
