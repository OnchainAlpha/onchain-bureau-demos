function blocks(text) {
  if (typeof text !== "string" || text.length > 16000)
    throw new RangeError("Use up to 16,000 characters.");
  return text
    .replace(/\r\n?/g, "\n")
    .trim()
    .split(/\n[ \t]*\n+/)
    .filter(Boolean)
    .map((block) =>
      block
        .split("\n")
        .map((v) => v.trim())
        .filter(Boolean),
    );
}
function calculate(text, floor = 0, remote = false) {
  if (!Number.isFinite(floor) || floor < 0) throw new RangeError("Invalid floor");
  const rows = [],
    invalid = [];
  blocks(text).forEach((card, i) => {
    const [title, detail = "", salary = ""] = card;
    const [company, mode, ...rest] = detail.split("·").map((v) => v.trim());
    const pair = salary.split(/[-–]/).map((s) => s.trim());
    if (
      card.length !== 3 ||
      !company ||
      rest.length ||
      !["Remote", "Hybrid", "Onsite"].includes(mode) ||
      pair.length !== 2 ||
      pair.some((v) => !/^\$(?:\d{1,8}|\d{1,3}(?:,\d{3}){1,2})$/.test(v))
    ) {
      invalid.push(i + 1);
      return;
    }
    const [low, high] = pair.map((v) => Number(v.slice(1).replaceAll(",", "")));
    if (low <= 0 || low > high) {
      invalid.push(i + 1);
      return;
    }
    if (low >= floor && (!remote || mode === "Remote"))
      rows.push({ title, company, mode, low, high });
  });
  rows.sort((a, b) => b.low - a.low);
  return { rows, invalid };
}
if (typeof module !== "undefined") module.exports = { calculate };
