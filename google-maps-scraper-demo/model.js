function blocks(text) {
  if (typeof text !== "string" || text.length > 16000)
    throw new RangeError("Use up to 16,000 characters.");
  return text
    .replace(/\r\n?/g, "\n")
    .trim()
    .split(/\n[ \t]*\n+/)
    .filter(Boolean)
    .map((block) =>
      block
        .split("\n")
        .map((v) => v.trim())
        .filter(Boolean),
    );
}
function calculate(text, minRating = 4.5, minReviews = 0) {
  if (
    !Number.isFinite(minRating) ||
    minRating < 0 ||
    minRating > 5 ||
    !Number.isSafeInteger(minReviews) ||
    minReviews < 0
  )
    throw new RangeError("Invalid filters");
  const rows = [],
    invalid = [];
  blocks(text).forEach((card, i) => {
    const [name, details = "", ratingLine = ""] = card;
    const parts = details.split("·").map((v) => v.trim());
    const found = ratingLine.match(/^(\d(?:\.\d)?)\s*\((\d{1,8}) reviews?\)$/i);
    if (
      card.length !== 3 ||
      parts.length !== 2 ||
      parts.some((p) => !p) ||
      !found ||
      +found[1] < 1 ||
      +found[1] > 5 ||
      +found[2] < 1
    ) {
      invalid.push(i + 1);
      return;
    }
    const [category, district] = parts;
    const rating = +found[1],
      reviews = +found[2];
    if (rating >= minRating && reviews >= minReviews)
      rows.push({ name, category, district, rating, reviews });
  });
  rows.sort((a, b) => b.reviews - a.reviews || b.rating - a.rating);
  return { rows, invalid, reviews: rows.reduce((s, row) => s + row.reviews, 0) };
}
if (typeof module !== "undefined") module.exports = { calculate };
