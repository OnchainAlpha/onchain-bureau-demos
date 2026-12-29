// Whole-dollar quotes and whole tokens make basis-point fees exact in hundredths of a cent.
function difference(ask, bid, quantity, feeBps, transfer) {
  const whole = (n, max) => Number.isInteger(n) && n >= 0 && n <= max;
  if (
    ![ask, bid, quantity].every((n) => whole(n, 100000) && n > 0) ||
    !whole(feeBps, 10000) ||
    !whole(transfer, 100000)
  )
    throw new RangeError(
      "Choose positive whole prices and quantity, a nonnegative transfer cost and a valid fee.",
    );
  // Round each fee to the nearest cent, independently.
  const buyFee = Math.round((ask * quantity * feeBps) / 100);
  const sellFee = Math.round((bid * quantity * feeBps) / 100);
  const gross = (bid - ask) * quantity;
  const costs = buyFee + sellFee + transfer * 100;
  return {
    gross,
    buyFee: buyFee / 100,
    sellFee: sellFee / 100,
    costs: costs / 100,
    net: (gross * 100 - costs) / 100,
  };
}
if (typeof module !== "undefined") module.exports = { difference };
