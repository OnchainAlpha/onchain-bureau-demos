function calculate(text, cutoff = 10) {
  const limit = [3, 10, 20].includes(cutoff) ? cutoff : 10,
    queries = new Map();
  let skipped = 0;
  for (const raw of String(text).split(/\r?\n/)) {
    if (!raw.trim()) continue;
    const [query, ...values] = raw.split("|").map((s) => s.trim());
    const valid = (s) => s === "-" || (/^\d{1,5}$/.test(s) && Number(s) >= 1 && Number(s) <= 10000);
    if (!query || values.length !== 3 || !values.every(valid)) {
      skipped++;
      continue;
    }
    const [site, a, b] = values.map((s) => (s === "-" ? null : Number(s))),
      key = query.toLowerCase();
    if (queries.has(key)) skipped++;
    queries.set(key, { query, site, a, b });
  }
  const rows = Array.from(queries.values()),
    inside = (n) => n !== null && n <= limit;
  const hits = (key) => rows.filter((r) => inside(r[key])).length;
  const gaps = rows.filter((r) => !inside(r.site) && (inside(r.a) || inside(r.b)));
  return { limit, skipped, rows, gaps, site: hits("site"), a: hits("a"), b: hits("b") };
}
if (typeof module !== "undefined") module.exports = { calculate };
