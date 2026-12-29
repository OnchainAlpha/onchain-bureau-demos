function calculate(text, cap = 100) {
  const ranked = [],
    seen = new Set();
  let invalid = 0,
    excluded = 0,
    duplicates = 0;
  const max = Number.isFinite(cap) ? Math.min(100, Math.max(0, cap)) : 100;
  for (const raw of text.split(/\r?\n/)) {
    if (!raw.trim()) continue;
    const parts = raw.split("|").map((x) => x.trim());
    const [term, volume, difficulty] = parts;
    if (
      parts.length !== 3 ||
      !term ||
      !/^\d+$/.test(volume) ||
      !/^\d+$/.test(difficulty) ||
      Number(volume) > 1000000000000 ||
      Number(difficulty) > 100
    ) {
      invalid++;
      continue;
    }
    const key = term.toLowerCase().replace(/\s+/g, " ");
    if (seen.has(key)) {
      duplicates++;
      continue;
    }
    seen.add(key);
    if (Number(difficulty) > max) {
      excluded++;
      continue;
    }
    ranked.push({
      term,
      volume: Number(volume),
      difficulty: Number(difficulty),
      score: Math.round((Number(volume) * (100 - Number(difficulty))) / 100),
    });
  }
  ranked.sort((a, b) => b.score - a.score || a.difficulty - b.difficulty);
  return { ranked, invalid, excluded, duplicates };
}
if (typeof module !== "undefined") module.exports = { calculate };
