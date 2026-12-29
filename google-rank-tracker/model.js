function calculate(text) {
  const days = new Map();
  let skipped = 0;
  for (const raw of String(text).split(/\r?\n/)) {
    if (!raw.trim()) continue;
    const pair = raw.trim().match(/^(\d{4}-\d{2}-\d{2})\s*\|\s*(\d{1,5})$/);
    if (!pair) {
      skipped++;
      continue;
    }
    const [, date, num] = pair,
      rank = Number(num),
      day = new Date(date + "T00:00:00Z");
    if (
      !Number.isFinite(day.getTime()) ||
      day.toISOString().slice(0, 10) !== date ||
      rank < 1 ||
      rank > 10000
    ) {
      skipped++;
      continue;
    }
    if (days.has(date)) skipped++;
    days.set(date, rank);
  }
  const rows = Array.from(days, ([date, rank]) => ({ date, rank })).sort((a, b) =>
    a.date.localeCompare(b.date),
  );
  const latest = rows.at(-1)?.rank ?? null;
  return {
    rows,
    skipped,
    latest,
    previous: rows.length > 1 ? rows.at(-2).rank - latest : null,
    net: rows.length > 1 ? rows[0].rank - latest : null,
  };
}
if (typeof module !== "undefined") module.exports = { calculate };
