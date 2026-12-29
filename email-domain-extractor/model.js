function domainSummary(text, unique = false) {
  if (typeof text !== "string" || typeof unique !== "boolean")
    throw new TypeError("Expected text and a counting mode.");
  const buckets = new Map();
  const skipped = [];
  let total = 0;
  text.split(/\r\n?|\n/u).forEach((line, i) => {
    const token = line.trim();
    if (!token) return;
    const [local, host, ...extra] = token.split("@");
    const domain = host?.toLowerCase() || "";
    const labels = domain.split(".");
    if (
      extra.length ||
      !/^[a-zA-Z0-9_+%-]+(?:\.[a-zA-Z0-9_+%-]+)*$/u.test(local) ||
      labels.length < 2 ||
      !labels.every((label) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/u.test(label))
    ) {
      skipped.push(i + 1);
      return;
    }
    total++;
    if (!buckets.has(domain)) buckets.set(domain, { count: 0, mailboxes: new Set() });
    const group = buckets.get(domain);
    group.count++;
    group.mailboxes.add(local);
  });
  const distinct = [...buckets.values()].reduce((sum, g) => sum + g.mailboxes.size, 0);
  const denominator = unique ? distinct : total;
  const groups = Array.from(buckets, ([domain, group]) => {
    const count = unique ? group.mailboxes.size : group.count;
    return {
      domain,
      count,
      share: count / denominator,
      duplicates: group.count - group.mailboxes.size,
    };
  });
  groups.sort((a, b) => b.count - a.count || a.domain.localeCompare(b.domain, "en"));
  return { total, distinct, skipped, denominator, groups };
}

if (typeof module !== "undefined") module.exports = { domainSummary };
