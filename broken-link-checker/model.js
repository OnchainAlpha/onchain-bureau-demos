function validAddress(value) {
  if (/^\/(?!\/)/.test(value)) return !value.includes("\\");
  if (!/^https?:\/\//i.test(value) || value.includes("\\")) return false;
  try {
    const u = new URL(value);
    return Boolean(u.hostname) && !u.username && !u.password;
  } catch {
    return false;
  }
}
function classify(code) {
  if (code === 404 || code === 410) return "Missing";
  if (code >= 500) return "Server";
  if (code >= 400) return "Client";
  if (code >= 300)
    return code === 304
      ? "Unchanged"
      : [300, 301, 302, 303, 307, 308].includes(code)
        ? "Redirect"
        : "Other 3xx";
  if (code >= 200) return "Success";
  return "Interim";
}
function calculate(text) {
  const entries = [],
    invalid = [];
  String(text)
    .split(/\r?\n/)
    .forEach((raw, i) => {
      if (!raw.trim()) return;
      const [address, code, ...extra] = raw.trim().split(/\s+/);
      if (extra.length || !validAddress(address) || !/^[1-5]\d\d$/.test(code)) {
        invalid.push(i + 1);
        return;
      }
      entries.push({ address, code: Number(code), kind: classify(Number(code)), row: i + 1 });
    });
  const order = ["Missing", "Server", "Client", "Redirect", "Other 3xx", "Interim"];
  const review = entries
    .filter((item) => order.includes(item.kind))
    .sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind));
  return {
    entries,
    invalid,
    review,
    missing: review.filter((item) => item.kind === "Missing").length,
  };
}
if (typeof module !== "undefined") module.exports = { calculate };
