function calculate(text, limit = Infinity, merge = true) {
  if (typeof text !== "string" || text.length > 4000)
    throw new RangeError("Use up to 4,000 characters.");
  if (limit !== Infinity && (!Number.isInteger(limit) || limit < 0))
    throw new RangeError("Invalid line count");
  const lines = text.split(/\r\n?|\n/).slice(0, limit);
  const keys = new Map();
  let seen = 0;
  lines.forEach((value, i) => {
    const question = value.trim().replace(/\s+/g, " ");
    if (!question.endsWith("?")) return;
    const clean = question.replace(/\?+$/, "").trim();
    if (!clean) return;
    const key = merge ? clean.toLowerCase() : i;
    if (!keys.has(key)) keys.set(key, { question: clean + "?", first: i + 1, count: 0 });
    keys.get(key).count++;
    seen++;
  });
  return { rows: [...keys.values()].sort((a, b) => b.count - a.count || a.first - b.first), seen };
}
if (typeof module !== "undefined") module.exports = { calculate };
