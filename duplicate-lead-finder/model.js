function sample(domain = "frosttide-west.example", city = "") {
  return [
    ["Reedloom", "Lime Bay", "reedloom.example"],
    ["REEDLOOM", "Lime  Bay", "reedloom.example"],
    ["FrostTide", "East Hill", "frosttide.example"],
    ["FrostTide", "East Hill", domain],
    ["Chalk Isle", "Lime Bay", "chalkisle.example"],
    ["Chalk Isle", city, "chalkisle.example"],
    ["Copperfinch", "Oak Cove", "copperfinch.example"],
    ["Copperfinch", "Maple Quay", "copperfinch.example"],
  ];
}
function inspect(records) {
  const normalize = (value) => value.trim().toLowerCase().replace(/\s+/gu, " ");
  const groups = new Map();
  const candidates = [],
    review = [],
    separate = [];
  for (const [i, [name, city, domain]] of records.entries()) {
    const row = { id: i + 1, name, city, domain };
    const company = normalize(name),
      location = normalize(city);
    if (!company || !location) {
      review.push({ rows: [row], reason: "Missing company or city" });
      continue;
    }
    const key = JSON.stringify([company, location]);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(row);
  }
  for (const rows of groups.values()) {
    if (rows.length === 1) {
      separate.push(rows[0]);
      continue;
    }
    const domains = new Set(rows.map((r) => normalize(r.domain)));
    if (domains.has("")) review.push({ rows, reason: "Missing domain" });
    else if (domains.size > 1) review.push({ rows, reason: "Conflicting domains" });
    else candidates.push(rows);
  }
  return { candidates, review, separate };
}
if (typeof module !== "undefined") module.exports = { inspect, sample };
