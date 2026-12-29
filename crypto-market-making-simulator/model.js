// A fixed $10 reference, whole tokens and integer cents throughout.
function simulate(sides, spread = 4, size = 100) {
  if (!Number.isInteger(spread) || spread < 2 || spread > 40 || spread % 2) {
    throw new RangeError("Use an even spread from 2 to 40 cents.");
  }
  if (!Number.isInteger(size) || size < 1 || size > 1000) {
    throw new RangeError("Use a size from 1 to 1,000 whole tokens.");
  }
  const bid = 1000 - spread / 2;
  const ask = 1000 + spread / 2;
  let tokens = 500;
  let cash = 500000;
  const capacity = (side) => (side === "bid" ? Math.floor(cash / bid) : tokens);
  const fills = [];
  for (const side of sides) {
    if (side !== "bid" && side !== "ask") throw new RangeError("Choose bid or ask.");
    const price = side === "bid" ? bid : ask;
    const filled = Math.min(size, capacity(side));
    const change = side === "bid" ? filled : -filled;
    cash -= change * price;
    tokens += change;
    fills.push({ side, price, filled, tokens, cash });
  }
  return {
    bid,
    ask,
    tokens,
    cash,
    fills,
    bidSize: Math.min(size, capacity("bid")),
    askSize: Math.min(size, capacity("ask")),
  };
}

if (typeof module !== "undefined") module.exports = { simulate };
