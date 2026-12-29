"use strict";
function sampleHolders() {
  return [3000, 1800, 1200, 1000, 900, 700, 550, 400, 300, 150].map((tokens, i) => ({
    name: i ? "Wallet " + i : "Reserve",
    tokens,
    reserve: i === 0,
  }));
}
function concentration(holders, top, excludeReserve = false) {
  if (!Array.isArray(holders) || !Number.isInteger(top) || top < 1)
    throw new TypeError("Select at least one address");
  const seen = new Set();
  const ranked = holders
    .filter((row) => {
      if (
        !row ||
        typeof row.name !== "string" ||
        !row.name.trim() ||
        seen.has(row.name) ||
        !Number.isSafeInteger(row.tokens) ||
        row.tokens < 0
      )
        throw new Error("Provide unique names and valid balances");
      seen.add(row.name);
      return !excludeReserve || !row.reserve;
    })
    .sort((a, b) => b.tokens - a.tokens);
  const total = ranked.reduce((sum, row) => sum + row.tokens, 0);
  if (!Number.isSafeInteger(total) || !total)
    throw new RangeError("Choose a positive, safe token total");
  const count = Math.min(top, ranked.length);
  const held = ranked.slice(0, count).reduce((sum, row) => sum + row.tokens, 0);
  return { ranked, total, count, held, remaining: total - held, share: (held / total) * 100 };
}
if (typeof module !== "undefined") module.exports = { sampleHolders, concentration };
