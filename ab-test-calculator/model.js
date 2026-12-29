// Wilson score bounds for one binomial proportion at 95% confidence.
function wilson(signups, visitors) {
  if (
    !Number.isInteger(visitors) ||
    visitors < 1 ||
    visitors > 100000000 ||
    !Number.isInteger(signups) ||
    signups < 0 ||
    signups > visitors
  ) {
    throw new RangeError(
      "Use 1 to 100 million visitors and a whole signup count from zero to the group size.",
    );
  }
  const rate = signups / visitors;
  const z = 1.959963984540054;
  const scale = 1 + (z * z) / visitors;
  const center = (rate + (z * z) / (2 * visitors)) / scale;
  const half = (z * Math.sqrt((rate * (1 - rate) + (z * z) / (4 * visitors)) / visitors)) / scale;
  return { rate, low: Math.max(0, center - half), high: Math.min(1, center + half) };
}
// Newcombe interval for B minus A. Combine opposite sides of the two score intervals.
function compare(signupsA, visitorsA, signupsB, visitorsB) {
  const a = wilson(signupsA, visitorsA);
  const b = wilson(signupsB, visitorsB);
  const difference = b.rate - a.rate;
  const low = difference - Math.hypot(b.rate - b.low, a.high - a.rate);
  const high = difference + Math.hypot(b.high - b.rate, a.rate - a.low);
  return { rateA: a.rate, rateB: b.rate, difference, low, high };
}
if (typeof module !== "undefined") module.exports = { compare };
