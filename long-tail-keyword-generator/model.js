function clean(text) {
  return text.normalize("NFC").trim().replace(/\s+/g, " ");
}
function list(text) {
  const seen = new Set(),
    out = [];
  for (const raw of text.split(/\r?\n/)) {
    const word = clean(raw),
      key = word.toLowerCase();
    if (word && !seen.has(key)) {
      seen.add(key);
      out.push(word);
    }
  }
  return out;
}
function calculate(seed, prefixes = "", suffixes = "") {
  const term = clean(seed),
    starts = list(prefixes),
    ends = list(suffixes);
  const seen = new Set(),
    phrases = [];
  const result = { phrases, modifiers: starts.length, audiences: ends.length, truncated: false };
  if (!term) return result;
  for (const start of starts.length ? starts : [""]) {
    for (const end of ends.length ? ends : [""]) {
      const idea = [start, term, end].filter(Boolean).join(" "),
        key = idea.toLowerCase();
      if (seen.has(key)) continue;
      if (phrases.length === 100) {
        result.truncated = true;
        return result;
      }
      seen.add(key);
      phrases.push(idea);
    }
  }
  return result;
}
if (typeof module !== "undefined") module.exports = { calculate };
