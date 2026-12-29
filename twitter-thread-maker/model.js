"use strict";
function makeThread(draft, budget = 120, numbered = true) {
  if (typeof draft !== "string" || !Number.isSafeInteger(budget) || budget < 10)
    throw new TypeError("Use text and a budget of at least 10 characters.");
  const paragraphs = draft
    .trim()
    .split(/\r?\n\s*\n/)
    .filter(Boolean)
    .map((block) => block.split(/\s+/));
  if (!paragraphs.length) return [];
  // Repack only when the total crosses a digit boundary, e.g. 9 to 10.
  let totalDigits = 1;
  while (true) {
    const parts = [];
    const room = () => budget - (numbered ? String(parts.length + 1).length + totalDigits + 2 : 0);
    for (const words of paragraphs) {
      let current = "",
        used = 0;
      for (const word of words) {
        const size = Array.from(word).length;
        if (current && used + 1 + size > room()) {
          parts.push(current);
          current = "";
          used = 0;
        }
        if (size > room())
          throw new Error(
            "One word or link exceeds the available space. Shorten it or raise the budget.",
          );
        if (current) {
          current += " ";
          used++;
        }
        current += word;
        used += size;
      }
      if (current) parts.push(current);
    }
    if (!numbered) return parts;
    if (String(parts.length).length === totalDigits)
      return parts.map((text, i) => i + 1 + "/" + parts.length + " " + text);
    totalDigits = String(parts.length).length;
  }
}
if (typeof module !== "undefined") module.exports = { makeThread };
