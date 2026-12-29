"use strict";
function sampleWeek() {
  return [
    ["Monday", "Instagram", "From clay to cup in six frames"],
    ["Tuesday", "LinkedIn", "What a kiln delay taught us"],
    ["Wednesday", "X", "Vote for the next glaze"],
    ["Thursday", "YouTube", "How to trim a foot ring"],
    ["Friday", "Instagram", "Meet the makers at the wheel"],
    ["Saturday", "YouTube", "A walk through the studio"],
    ["Sunday", "X", "Which cup should return?"],
  ].map(([day, channel, idea]) => ({ day, channel, idea }));
}
function weekMix(week, full = false) {
  if (!Array.isArray(week) || week.length !== 7)
    throw new Error("Provide seven days starting on Monday");
  const counts = new Map();
  let total = 0;
  for (const { channel, idea } of week.slice(0, full ? 7 : 5)) {
    if (!idea.trim()) continue;
    if (!channel.trim()) throw new Error("Choose a channel");
    counts.set(channel, (counts.get(channel) || 0) + 1);
    total++;
  }
  return { counts, total };
}
if (typeof module !== "undefined") module.exports = { sampleWeek, weekMix };
