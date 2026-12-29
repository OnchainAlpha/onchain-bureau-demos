"use strict";
function engagement(counts, include = true) {
  if (!Array.isArray(counts) || counts.length !== 6 || typeof include !== "boolean")
    throw new Error("Provide six counts and choose which interactions to include.");
  for (const value of counts)
    if (!Number.isSafeInteger(value) || value < 0 || value > 1e9)
      throw new Error("All six counts must be whole numbers from zero to one billion.");
  const [likes, comments, saves, shares, reach, followers] = counts;
  const total = likes + comments + (include ? saves + shares : 0);
  const rate = (base) => (base > 0 ? (100 * total) / base : null);
  return { total, byReach: rate(reach), byFollowers: rate(followers) };
}
if (typeof module !== "undefined") module.exports = { engagement };
