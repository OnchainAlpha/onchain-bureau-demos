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
function calculate(target, text) {
  const domain = host(target),
    links = [],
    invalid = [];
  let internal = 0,
    unrelated = 0;
  if (domain)
    String(text)
      .split(/\r?\n/)
      .forEach((raw, i) => {
        if (!raw.trim()) return;
        const columns = raw.split(/[|\t]/).map((s) => s.trim());
        const [from, to, rel = ""] = columns;
        const source = host(from),
          destination = host(to);
        if ((columns.length !== 2 && columns.length !== 3) || !source || !destination) {
          invalid.push(i + 1);
          return;
        }
        if (destination !== domain) {
          unrelated++;
          return;
        }
        if (source === domain) {
          internal++;
          return;
        }
        const tags = [
          ...new Set(
            rel
              .toLowerCase()
              .split(/[\s,]+/)
              .filter(Boolean),
          ),
        ];
        links.push({ row: i + 1, source, tags });
      });
  return {
    domain,
    links,
    invalid,
    internal,
    unrelated,
    hosts: new Set(links.map((l) => l.source)).size,
  };
}
if (typeof module !== "undefined") module.exports = { calculate };
