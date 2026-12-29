const paths = { dip: [100, 80, 60, 75, 100, 120], rise: [100, 105, 110, 115, 125, 130] };
function compare(prices, budget, feeBps) {
  if (
    !prices.length ||
    !prices.every((p) => Number.isFinite(p) && p >= 0.01 && p <= 1000000) ||
    !Number.isInteger(budget) ||
    budget < 1 ||
    budget > 1000000 ||
    !Number.isInteger(feeBps) ||
    feeBps < 0 ||
    feeBps > 10000
  )
    throw new RangeError(
      "Use positive prices, a whole dollar budget and a fee of 0 to 10,000 basis points.",
    );
  // Deduct the same proportional cost in each scenario, retaining fractional tokens.
  const net = (budget * (10000 - feeBps)) / 10000;
  const each = net / prices.length;
  const lots = prices.map((p) => each / p);
  const units = lots.reduce((a, b) => a + b, 0);
  const upfrontUnits = net / prices[0];
  const close = prices.at(-1);
  return {
    lots,
    units,
    upfrontUnits,
    recurring: units * close,
    upfront: upfrontUnits * close,
    fees: budget - net,
  };
}
if (typeof module !== "undefined") module.exports = { compare, paths };
