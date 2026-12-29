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
function calculate(text, sector = "", small = false) {
  const rows = [],
    invalid = [];
  const cards = blocks(text);
  cards.forEach((card, i) => {
    const [name, details = "", team = ""] = card;
    const parts = details.split("·").map((t) => t.trim());
    const match = team.match(/^(\d{1,7})\s*[-–]\s*(\d{1,7})\s+employees$/i);
    if (
      card.length !== 3 ||
      parts.length !== 2 ||
      parts.some((p) => !p) ||
      !match ||
      +match[1] < 1 ||
      +match[1] > +match[2]
    ) {
      invalid.push(i + 1);
      return;
    }
    const [industry, city] = parts;
    if (!industry.toLowerCase().includes(sector.trim().toLowerCase()) || (small && +match[2] > 50))
      return;
    rows.push({ name, industry, city, minEmployees: +match[1], maxEmployees: +match[2] });
  });
  return { rows, invalid, total: cards.length };
}
if (typeof module !== "undefined") module.exports = { calculate };
