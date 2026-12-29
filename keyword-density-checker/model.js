function wordsOf(text) {
  return text.normalize("NFC").match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}]*/gu) ?? [];
}
function calculate(text, query) {
  const words = wordsOf(text),
    tokens = words.map((w) => w.toLowerCase()),
    phrase = wordsOf(query).map((w) => w.toLowerCase());
  const excerpts = [];
  let matches = 0;
  for (let i = 0; phrase.length && i + phrase.length <= words.length; ) {
    if (!phrase.every((word, j) => tokens[i + j] === word)) {
      i++;
      continue;
    }
    matches++;
    if (excerpts.length < 20) {
      const before = words.slice(Math.max(0, i - 3), i).join(" ");
      const hit = words.slice(i, i + phrase.length).join(" ");
      const after = words.slice(i + phrase.length, i + phrase.length + 3).join(" ");
      excerpts.push({ start: i + 1, text: (before + " [" + hit + "] " + after).trim() });
    }
    i += phrase.length;
  }
  const covered = matches * phrase.length;
  return {
    words: words.length,
    phraseWords: phrase.length,
    matches,
    covered,
    excerpts,
    density: words.length ? (100 * matches) / words.length : 0,
    coverage: words.length ? (100 * covered) / words.length : 0,
  };
}
if (typeof module !== "undefined") module.exports = { calculate };
