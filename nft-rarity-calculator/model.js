// Each badge has a background, a motif and a frame.
const badges = [
  ["Mint", "Circle", "Plain"],
  ["Mint", "Square", "Plain"],
  ["Peach", "Circle", "Plain"],
  ["Mint", "Triangle", "Plain"],
  ["Mint", "Circle", "Ring"],
  ["Lilac", "Circle", "Plain"],
  ["Lilac", "Star", "Ring"],
  ["Peach", "Square", "Plain"],
  ["Mint", "Square", "Ring"],
  ["Peach", "Triangle", "Plain"],
  ["Lilac", "Square", "Plain"],
  ["Mint", "Circle", "Plain"],
];
function calculate(item, traits) {
  if (
    !Number.isInteger(item) ||
    !Number.isInteger(traits) ||
    item < 1 ||
    item > badges.length ||
    traits < 1 ||
    traits > 3
  )
    throw new RangeError("Choose a badge and a trait count");
  const details = badges.map((b) =>
    b
      .slice(0, traits)
      .map((value, i) => ({ value, count: badges.filter((other) => other[i] === value).length })),
  );
  const scores = details.map((parts) => parts.reduce((sum, p) => sum + badges.length / p.count, 0));
  const score = scores[item - 1];
  return {
    badges,
    parts: details[item - 1],
    score,
    rank: 1 + scores.filter((n) => n > score).length,
    tied: scores.filter((n) => n === score).length,
  };
}
if (typeof module !== "undefined") module.exports = { calculate };
