function examplePost() {
  return [
    "We lost half our testers on the first screen.",
    "One line of copy changed the conversation.",
    "",
    "We asked eight people to try a fictional wallet. Four stopped at “Connect” because they thought it would move funds.",
    "",
    "In the next round, we explained what the button would do before asking anyone to tap it.",
    "",
    "Which step would you test first?",
    "",
    "#UXResearch #Web3",
  ].join("\n");
}

function normalizeLines(text) {
  if (typeof text !== "string") throw new TypeError("Expected a text draft.");
  return text.replace(/\r\n?/g, "\n");
}

function analyzePost(text) {
  const draft = normalizeLines(text);
  const lines = draft.split("\n");
  return {
    characters: Array.from(draft).length,
    words: draft.match(/\S+/gu)?.length ?? 0,
    paragraphs: draft.trim() ? draft.trim().split(/\n(?:[^\S\n]*\n)+/u).length : 0,
    firstLine: lines[0],
    firstLineLength: Array.from(lines[0]).length,
    hashtags: draft.match(/(?:^|\s)#[\p{L}\p{M}\p{N}_]+/gu)?.length ?? 0,
  };
}

// Preserve intentional single line breaks and paragraph boundaries.
function cleanSpacing(text) {
  return normalizeLines(text)
    .split("\n")
    .map((line) => line.trim().replace(/[ \t]+/g, " "))
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

if (typeof module !== "undefined") module.exports = { examplePost, analyzePost, cleanSpacing };
