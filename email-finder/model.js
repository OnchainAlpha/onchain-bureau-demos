const teamRoles = new Set([
  "hello",
  "info",
  "events",
  "press",
  "media",
  "sales",
  "partners",
  "partnerships",
  "support",
  "contact",
  "team",
  "jobs",
  "careers",
  "help",
  "office",
  "billing",
  "community",
]);

function findInboxes(text, organization = "") {
  if (typeof text !== "string" || typeof organization !== "string")
    throw new TypeError("Expected text and a domain.");
  const filter = organization.trim().toLowerCase();
  const found = new Map();
  text.split(/\r\n?|\n/u).forEach((line, i) => {
    // Inspect complete tokens only. Never infer an inbox from a bare domain.
    for (const token of line.split(/[\s,;:<>()[\]"]+/u)) {
      const address = token.replace(/[.!?]$/u, "").toLowerCase();
      const parts = address.split("@");
      if (parts.length !== 2) continue;
      const [role, domain] = parts;
      if (!teamRoles.has(role) || (filter && domain !== filter)) continue;
      const labels = domain.split(".");
      if (
        labels.length < 2 ||
        domain.length > 253 ||
        !labels.every((label) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/u.test(label))
      )
        continue;
      if (!found.has(address)) found.set(address, { address, domain, lines: [], mentions: 0 });
      const row = found.get(address);
      row.mentions++;
      if (row.lines.at(-1) !== i + 1) row.lines.push(i + 1);
    }
  });
  return [...found.values()];
}

if (typeof module !== "undefined") module.exports = { findInboxes };
