function calculate(text, filter = "") {
  const tally = new Map();
  let skipped = 0,
    clicks = 0,
    impressions = 0;
  const needle = String(filter).trim().toLowerCase();
  const valid = (s) => /^\d{1,10}$/.test(s) && Number(s) <= 1e9;
  const rate = (c, i) => (i ? (100 * c) / i : null);
  for (const raw of String(text).split(/\r?\n/)) {
    if (!raw.trim()) continue;
    const parts = raw.split("|").map((s) => s.trim());
    const [query, c, i] = parts;
    if (parts.length !== 3 || !query || !valid(c) || !valid(i) || Number(c) > Number(i)) {
      skipped++;
      continue;
    }
    const key = query.toLowerCase();
    if (!key.includes(needle)) continue;
    const item = tally.get(key) ?? { query, clicks: 0, impressions: 0 };
    item.clicks += Number(c);
    item.impressions += Number(i);
    tally.set(key, item);
    clicks += Number(c);
    impressions += Number(i);
  }
  const rows = Array.from(tally.values(), (item) => ({
    ...item,
    ctr: rate(item.clicks, item.impressions),
  })).sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions);
  return { rows, skipped, clicks, impressions, ctr: rate(clicks, impressions) };
}
if (typeof module !== "undefined") module.exports = { calculate };
