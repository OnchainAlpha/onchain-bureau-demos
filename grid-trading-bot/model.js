const path = [100, 94, 103, 107, 99, 97, 102];
function grid(prices, spacing) {
  if (
    prices[0] !== 100 ||
    !prices.every((p) => Number.isFinite(p) && p > 0) ||
    !Number.isInteger(spacing) ||
    spacing < 1 ||
    spacing > 5
  )
    throw new RangeError("Start at $100 with positive prices and spacing from $1 to $5.");
  const levels = Array.from({ length: 7 }, (_, i) => 100 + (i - 3) * spacing);
  let anchor = 3,
    cash = 300,
    tokens = 3;
  const fills = [];
  for (const [i, price] of prices.entries()) {
    // The anchor has no resting order. Only an adjacent level can fill next.
    while (anchor > 0 && price <= levels[anchor - 1]) {
      anchor--;
      cash -= levels[anchor];
      tokens++;
      fills.push({ tick: i + 1, side: "buy", price: levels[anchor] });
    }
    while (anchor < levels.length - 1 && price >= levels[anchor + 1]) {
      anchor++;
      cash += levels[anchor];
      tokens--;
      fills.push({ tick: i + 1, side: "sell", price: levels[anchor] });
    }
  }
  return { levels, anchor, cash, tokens, fills };
}
if (typeof module !== "undefined") module.exports = { grid, path };
