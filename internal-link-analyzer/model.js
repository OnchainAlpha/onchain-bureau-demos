// Paths belong to one site. Anchor fragments do not create new pages.
function pathKey(value) {
  if (!/^\/(?!\/)/.test(value) || value.includes("\\")) return null;
  const path = value.split("#")[0];
  return path || null;
}
function calculate(text) {
  const sources = new Map(),
    invalid = [];
  let repeated = 0,
    self = 0;
  String(text)
    .split(/\r?\n/)
    .forEach((raw, i) => {
      if (!raw.trim()) return;
      const columns = raw.trim().split(/\s+/).map(pathKey);
      if (columns.length > 2 || columns.includes(null)) {
        invalid.push(i + 1);
        return;
      }
      for (const path of columns) if (!sources.has(path)) sources.set(path, new Set());
      const [from, to] = columns;
      if (!to) return;
      if (from === to) {
        self++;
        return;
      }
      const parents = sources.get(to);
      if (parents.has(from)) repeated++;
      parents.add(from);
    });
  const pages = Array.from(sources, ([path, parents]) => ({ path, inbound: parents.size })).sort(
    (a, b) => a.inbound - b.inbound || a.path.localeCompare(b.path),
  );
  return {
    pages,
    invalid,
    repeated,
    self,
    edges: pages.reduce((total, page) => total + page.inbound, 0),
    unlinked: pages.filter((p) => !p.inbound).length,
  };
}
if (typeof module !== "undefined") module.exports = { calculate };
