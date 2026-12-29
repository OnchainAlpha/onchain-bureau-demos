const purchases = [1200, 2400, 800, 4000, 1600];
// Inputs are whole dollars. A whole percentage of a whole dollar is exact in cents.
function allocate(orders, budget, ratio, cap) {
  const valid = (n) => Number.isInteger(n) && n >= 0 && n <= 1000000;
  if (![...orders, budget, ratio, cap].every(valid) || ratio > 100)
    throw new RangeError(
      "Choose whole dollar amounts up to one million and a ratio from 0 to 100.",
    );
  let remaining = budget * 100;
  const rows = orders.map((leader) => {
    const request = leader * ratio;
    const capped = Math.min(request, cap * 100);
    const amount = Math.min(remaining, capped);
    remaining -= amount;
    return {
      leader,
      requested: request / 100,
      allocated: amount / 100,
      capLimited: capped < request,
      cashLimited: amount < capped,
    };
  });
  return { rows, remaining: remaining / 100, spent: (budget * 100 - remaining) / 100 };
}
if (typeof module !== "undefined") module.exports = { allocate, purchases };
