function sampleContacts() {
  return [
    "Name\tEmail",
    "Mira Lane\tmira@example.org",
    "Jo Vale\tpartners@example.org",
    "Mira Lane\tMira@EXAMPLE.ORG",
    "Rin Doe\tpartners@EXAMPLE.org",
    "Ari Keys\tari+meetup@example.net",
    "Ari Keys\tari@example.net",
    "Pax Reed\t",
  ].join("\n");
}

// Input is two tab-separated columns copied from a spreadsheet.
function findDuplicates(text, foldCase = true) {
  const groups = new Map(),
    invalid = [];
  let count = 0;
  const lines = text.split(/\r\n?|\n/);
  for (const [index, raw] of lines.entries()) {
    if (!raw.trim()) continue;
    const columns = raw.split("\t").map((s) => s.trim());
    const [name, email] = columns;
    if (index === 0 && columns.length === 2 && /^name$/i.test(name) && /^email$/i.test(email))
      continue;
    const row = index + 1;
    count++;
    if (columns.length !== 2 || !name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      invalid.push(row);
      continue;
    }
    const [local, domain] = email.split("@");
    const key = (foldCase ? local.toLowerCase() : local) + "@" + domain.toLowerCase();
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push({ name, row });
  }
  const duplicates = [];
  for (const [address, entries] of groups) {
    if (entries.length < 2) continue;
    const names = new Set(entries.map((entry) => entry.name));
    duplicates.push({
      address,
      rows: entries.map((entry) => entry.row),
      names: [...names],
      conflict: names.size > 1,
    });
  }
  return { count, invalid, duplicates, uniqueAddresses: groups.size };
}
if (typeof module !== "undefined") module.exports = { findDuplicates, sampleContacts };
