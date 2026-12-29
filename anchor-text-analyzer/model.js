function calculate(text, caseSensitive = false) {
  const counts = new Map();
  let total = 0;
  for (const raw of String(text).split(/\r?\n/)) {
    const phrase = raw.trim().replace(/\s+/g, " ").normalize("NFC");
    if (!phrase) continue;
    const key = caseSensitive ? phrase : phrase.toLowerCase();
    if (!counts.has(key)) counts.set(key, { label: phrase, count: 0 });
    counts.get(key).count++;
    total++;
  }
  const phrases = Array.from(counts.values(), (item) => ({
    ...item,
    share: (100 * item.count) / total,
  })).sort((a, b) => b.count - a.count);
  return { total, phrases, distinct: phrases.length, repeats: total - phrases.length };
}
if (typeof module !== "undefined") module.exports = { calculate };
