function calculate(text, minimum = 10) {
  const queries = new Map(),
    flags = [];
  const floor = Number.isFinite(minimum) ? Math.max(1, minimum) : 10;
  let invalid = 0;
  for (const raw of text.split(/\r?\n/)) {
    if (!raw.trim()) continue;
    const parts = raw.split("|").map((x) => x.trim());
    const [query, path, amount] = parts;
    if (
      parts.length !== 3 ||
      !query ||
      !/^\/(?!\/)[^\s?#\\]*$/.test(path) ||
      !/^\d+$/.test(amount) ||
      !Number.isSafeInteger(Number(amount))
    ) {
      invalid++;
      continue;
    }
    const key = query.normalize("NFC").toLowerCase().replace(/\s+/g, " ");
    if (!queries.has(key)) queries.set(key, new Map());
    const pages = queries.get(key);
    const total = (pages.get(path) ?? 0) + Number(amount);
    if (!Number.isSafeInteger(total)) {
      invalid++;
      continue;
    }
    pages.set(path, total);
  }
  for (const [query, values] of queries) {
    const pages = [...values]
      .filter(([, n]) => n >= floor)
      .map(([path, impressions]) => ({ path, impressions }))
      .sort((a, b) => b.impressions - a.impressions);
    if (pages.length > 1) flags.push({ query, pages });
  }
  return { queries: queries.size, flags, invalid };
}
if (typeof module !== "undefined") module.exports = { calculate };
