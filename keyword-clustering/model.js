function calculate(text, threshold = 50) {
  const phrases = [],
    tokens = [],
    seen = new Set();
  let skipped = 0;
  const pct = Number.isFinite(threshold) ? Math.max(1, Math.min(100, threshold)) : 50;
  for (const raw of text.split(/\r?\n/)) {
    const phrase = raw.trim();
    if (!phrase) continue;
    const words =
      phrase
        .normalize("NFC")
        .toLowerCase()
        .match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}]*/gu) ?? [];
    const key = words.join(" ");
    if (!words.length || seen.has(key) || phrases.length >= 120) {
      skipped++;
      continue;
    }
    seen.add(key);
    phrases.push(phrase);
    tokens.push(new Set(words));
  }
  // Join every qualifying pair, including phrases that bridge earlier clusters.
  const parents = phrases.map((_, i) => i);
  function root(i) {
    while (i !== parents[i]) i = parents[i];
    return i;
  }
  for (let i = 0; i < tokens.length; i++) {
    for (let j = 0; j < i; j++) {
      const a = tokens[i],
        b = tokens[j];
      let shared = 0;
      for (const word of a) if (b.has(word)) shared++;
      const union = a.size + b.size - shared;
      if (shared * 100 >= pct * union) parents[root(i)] = root(j);
    }
  }
  const groups = new Map();
  phrases.forEach((phrase, i) => {
    const id = root(i);
    if (!groups.has(id)) groups.set(id, []);
    groups.get(id).push(phrase);
  });
  const clusters = [...groups.values()].sort((a, b) => b.length - a.length);
  return { clusters, count: phrases.length, skipped };
}
if (typeof module !== "undefined") module.exports = { calculate };
