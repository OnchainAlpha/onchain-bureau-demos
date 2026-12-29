// A host or an absolute HTTP(S) URL. Never follow the supplied links.
function host(value) {
  const input = String(value).trim();
  if (!input || /[\s\\]/.test(input) || /^[/?#]/.test(input)) return null;
  try {
    const full = /^https?:\/\//i.test(input);
    if (!full && input.includes("://")) return null;
    const url = new URL(full ? input : "https://" + input);
    const domain = url.hostname.replace(/\.$/, "");
    if (url.username || url.password || !domain.includes(".") || domain.length > 253) return null;
    return domain.split(".").every((label) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label))
      ? domain
      : null;
  } catch {
    return null;
  }
}
function hostList(text, name) {
  const hosts = new Set(),
    invalid = [];
  String(text)
    .split(/\r?\n/)
    .forEach((raw, i) => {
      if (!raw.trim()) return;
      const domain = host(raw);
      if (domain) hosts.add(domain);
      else invalid.push(name + " " + (i + 1));
    });
  return { hosts, invalid };
}
function calculate(yours, first, second, both = false) {
  const own = hostList(yours, "Your site"),
    a = hostList(first, "A"),
    b = hostList(second, "B");
  const invalid = [...own.invalid, ...a.invalid, ...b.invalid];
  const all = new Set([...a.hosts, ...b.hosts]);
  const gaps = [];
  let covered = 0,
    shared = 0;
  for (const domain of all) {
    if (own.hosts.has(domain)) {
      covered++;
      continue;
    }
    const firstHas = a.hosts.has(domain),
      secondHas = b.hosts.has(domain);
    const overlap = firstHas && secondHas;
    if (overlap) shared++;
    if (!both || overlap)
      gaps.push({ domain, overlap, source: overlap ? "A + B" : firstHas ? "A" : "B" });
  }
  gaps.sort((a, b) => Number(b.overlap) - Number(a.overlap) || a.domain.localeCompare(b.domain));
  return { gaps, covered, shared, own: own.hosts.size, invalid };
}
if (typeof module !== "undefined") module.exports = { calculate };
