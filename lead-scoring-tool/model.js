// Each rating is out of five, in the order fit, engagement, timing.
const opportunities = [
  { name: "Harbor", ratings: [5, 2, 3] },
  { name: "Drift", ratings: [2, 5, 4] },
  { name: "Elm", ratings: [3, 3, 5] },
];
function rank(rows, weights) {
  const valid = (values, max) =>
    Array.isArray(values) &&
    values.length === 3 &&
    values.every((v) => Number.isInteger(v) && v >= 0 && v <= max);
  if (!valid(weights, 100)) throw new RangeError("Choose three weights from 0 to 100.");
  const total = weights.reduce((a, b) => a + b, 0);
  if (!total) return [];
  return rows
    .map(({ name, ratings }) => {
      if (!valid(ratings, 5))
        throw new RangeError("Each rating must be a whole number from 0 to 5.");
      const points = ratings.reduce((sum, n, i) => sum + n * weights[i], 0);
      return { name, ratings, score: (20 * points) / total };
    })
    .sort((a, b) => b.score - a.score);
}
if (typeof module !== "undefined") module.exports = { rank, opportunities };
