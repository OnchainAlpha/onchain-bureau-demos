const sampleCases = [
  "Intro | CRM | CRM | Sales",
  "Refund | Support | Billing | Support",
  "Bug | Support | Support | Support",
  "Demo | Sales | CRM | Sales",
  "Terms | Legal | Legal | Legal",
  "Invoice | Billing | Billing | billing",
].join("\n");
function evaluate(text, fold = true) {
  const rows = [],
    ids = new Set();
  const key = (s) => (fold ? s.toLowerCase() : s);
  const lines = text.split(/\r?\n/);
  for (const [index, line] of lines.entries()) {
    if (!line.trim()) continue;
    const fields = line.split("|").map((s) => s.trim());
    const [id, expected, before, after] = fields;
    if (fields.length !== 4 || fields.some((s) => !s))
      throw new Error("Provide four values on line " + (index + 1) + ".");
    if (ids.has(id)) throw new Error("Repeated case on line " + (index + 1) + ".");
    ids.add(id);
    const oldPass = key(before) === key(expected),
      newPass = key(after) === key(expected);
    const status =
      oldPass === newPass ? (newPass ? "Pass" : "Still failing") : newPass ? "Fixed" : "Regression";
    rows.push({ id, expected, before, after, oldPass, newPass, status });
  }
  if (!rows.length) throw new Error("Add at least one test case.");
  return {
    rows,
    oldPass: rows.filter((r) => r.oldPass).length,
    newPass: rows.filter((r) => r.newPass).length,
    regressions: rows.filter((r) => r.status === "Regression").length,
  };
}
if (typeof module !== "undefined") module.exports = { sampleCases, evaluate };
