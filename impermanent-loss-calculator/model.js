function compareLiquidity(deposit, initial, finalPrice) {
  if (![deposit, initial, finalPrice].every((n) => Number.isFinite(n) && n > 0))
    throw new RangeError("Use positive prices and a positive deposit.");
  const ratio = finalPrice / initial;
  const hold = (deposit * (1 + ratio)) / 2;
  const pool = deposit * Math.sqrt(ratio);
  if (![hold, pool].every((n) => Number.isFinite(n) && n > 0))
    throw new RangeError("Prices are outside the model range.");
  const dollars = pool / 2;
  const tokens = dollars / finalPrice;
  const gap = Math.max(0, hold - pool);
  return { hold, pool, dollars, tokens, gap, relative: gap ? -gap / hold : 0 };
}

if (typeof module !== "undefined") module.exports = { compareLiquidity };
