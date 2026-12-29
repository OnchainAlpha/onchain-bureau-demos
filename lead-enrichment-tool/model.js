const directory = [
  { domain: "reedloom.example", name: "Reedloom", sector: "Materials", team: 42 },
  { domain: "frosttide.example", name: "FrostTide", sector: "Logistics", team: 86 },
  { domain: "copperfinch.example", name: "Copperfinch", sector: "Design", team: 18 },
  { domain: "chalkisle.example", name: "Chalk Isle", sector: "Education", team: 33 },
];
function enrich(input, stripWww = true) {
  const lookup = new Map(directory.map((company) => [company.domain, company]));
  const rows = [];
  for (const [index, line] of input.split(/\r\n?|\n/).entries()) {
    if (!line.trim()) continue;
    let domain = line.trim().toLowerCase();
    if (stripWww) domain = domain.replace(/^www\./, "");
    const valid =
      domain.length <= 253 && /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+example$/.test(domain);
    const company = valid ? lookup.get(domain) : undefined;
    rows.push({
      line: index + 1,
      domain: valid ? domain : null,
      company: company ? { ...company } : null,
      status: !valid ? "invalid" : company ? "matched" : "unmatched",
    });
  }
  return { rows, matched: rows.filter((r) => r.company).length };
}
if (typeof module !== "undefined") module.exports = { enrich, directory };
