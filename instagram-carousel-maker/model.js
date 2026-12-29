"use strict";
function splitSlides(text, budget = 15) {
  if (typeof text !== "string" || !Number.isInteger(budget) || budget < 1 || budget > 100)
    throw new TypeError("Use text and a whole number of words from 1 to 100.");
  const slides = [];
  for (const paragraph of text.trim().split(/\r?\n\s*\n/)) {
    if (!paragraph.trim()) continue;
    const words = paragraph.trim().split(/\s+/);
    for (let start = 0; start < words.length; start += budget)
      slides.push(words.slice(start, start + budget).join(" "));
  }
  return slides;
}
if (typeof module !== "undefined") module.exports = { splitSlides };
