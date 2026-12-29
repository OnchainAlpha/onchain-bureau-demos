const closes = [100, 102, 105, 107, 110, 106, 103, 101, 96, 98, 101, 104, 108, 106, 102, 100];
function replay(prices, lookback, feeBps) {
  if (
    !prices.length ||
    !prices.every((p) => Number.isInteger(p) && p >= 1 && p <= 10000) ||
    !Number.isInteger(lookback) ||
    lookback < 2 ||
    lookback > 100 ||
    !Number.isInteger(feeBps) ||
    feeBps < 0 ||
    feeBps > 100
  )
    throw new RangeError("Check whole-dollar closes, lookback and basis points.");
  let cash = 200000,
    tokens = 0,
    fees = 0,
    next = null;
  const rows = prices.map((price, i) => {
    // Cash and fees are in cents. Execute yesterday’s signal before reading this close into the average.
    const value = 10 * price * 100;
    const fee = Math.round((value * feeBps) / 10000);
    let fill = null;
    if (next === "buy" && cash >= value + fee) {
      cash -= value + fee;
      tokens = 10;
      fill = "buy";
    }
    if (next === "sell") {
      cash += value - fee;
      tokens = 0;
      fill = "sell";
    }
    if (fill) fees += fee;
    const average =
      i + 1 < lookback
        ? null
        : prices.slice(i + 1 - lookback, i + 1).reduce((a, b) => a + b, 0) / lookback;
    next = null;
    if (average !== null && price > average && !tokens) next = "buy";
    if (average !== null && price < average && tokens) next = "sell";
    return { day: i + 1, price, average, fill, next };
  });
  return {
    rows,
    fees: fees / 100,
    cash: cash / 100,
    tokens,
    value: cash / 100 + prices.at(-1) * tokens,
  };
}
if (typeof module !== "undefined") module.exports = { replay, closes };
