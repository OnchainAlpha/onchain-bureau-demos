"use strict";
function typingTrace(query) {
  if (typeof query !== "string" || query.length > 24) throw new Error("Use up to 24 characters.");
  const items = [
    ["Ink wash", 14, "#7ab3e4"],
    ["Indigo paper", 6, "#a4aaff"],
    ["Pocket ink", 9, "#ffa7a1"],
    ["Mint brush", 5, "#8be2cb"],
    ["Cotton sheet", 4, "#fff4d8"],
    ["Twig pen", 8, "#f1be89"],
  ];
  const steps = [];
  let text = "";
  for (const key of ["", ...query]) {
    text += key;
    const term = text.toLowerCase().trim();
    const matches = items.filter(([name]) => name.toLowerCase().includes(term));
    steps.push({ text, matches });
  }
  return steps;
}
if (typeof module !== "undefined") module.exports = { typingTrace };
