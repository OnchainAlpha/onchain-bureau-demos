const specialists = [
  { role: "Researcher", words: ["find", "sources", "verify", "research", "evidence"] },
  { role: "Editor", words: ["write", "draft", "rewrite", "proofread", "edit"] },
  { role: "Analyst", words: ["count", "compare", "calculate", "chart", "analyze"] },
];
function route(prompt, minimum = 2) {
  if (!Number.isInteger(minimum) || minimum < 1 || minimum > 5)
    throw new RangeError("Choose a positive whole minimum up to five.");
  const terms = new Set(prompt.toLowerCase().match(/[\p{L}\p{N}]+/gu) || []);
  const ranking = specialists
    .map(({ role, words }) => ({ role, words, hits: words.filter((word) => terms.has(word)) }))
    .sort((a, b) => b.hits.length - a.hits.length);
  const best = ranking[0].hits.length;
  const tied = ranking.filter((row) => row.hits.length === best);
  let reason = null;
  if (!best) reason = "No specialist words matched.";
  else if (best < minimum) reason = "The best match is below the minimum.";
  else if (tied.length > 1)
    reason = tied.map((row) => row.role).join(" and ") + " tie with " + best + " matches each.";
  return {
    destination: reason ? "Human review" : ranking[0].role,
    reason: reason || "One specialist has the most matching terms.",
    ranking,
  };
}
if (typeof module !== "undefined") module.exports = { route, specialists };
