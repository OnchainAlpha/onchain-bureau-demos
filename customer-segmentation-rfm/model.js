// Each row is [account, days since latest order, orders in year, annual spend in dollars].
const customers = [
  ["Ash", 8, 5, 1200],
  ["Rye", 28, 3, 1000],
  ["Sky", 12, 1, 450],
  ["Bay", 45, 7, 2100],
  ["Fir", 65, 4, 1250],
  ["Zen", 90, 2, 500],
];
function segment(rows, maxDays, minOrders, minSpend) {
  const valid = (n) => Number.isSafeInteger(n) && n >= 0;
  if (![maxDays, minOrders, minSpend].every(valid))
    throw new RangeError("Use nonnegative integer thresholds.");
  return rows.map(([name, days, orders, spend]) => {
    if (![days, orders, spend].every(valid)) throw new RangeError("Check customer totals.");
    const recent = days <= maxDays;
    const repeat = orders >= minOrders && spend >= minSpend;
    const group = recent ? (repeat ? "Core" : "Developing") : repeat ? "Lapsed core" : "Inactive";
    return { name, days, orders, spend, group };
  });
}
if (typeof module !== "undefined") module.exports = { segment, customers };
