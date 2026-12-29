// Support escaped quotes and multiline fields. A closing quote must end its field.
function parseCsv(source) {
  const rows = [];
  let row = [],
    cell = "",
    quoted = false,
    closed = false;
  const data = source.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  function finish() {
    row.push(cell);
    cell = "";
    closed = false;
  }
  for (let i = 0; i < data.length; i++) {
    const ch = data[i];
    if (quoted) {
      if (ch !== '"') cell += ch;
      else if (data[i + 1] === '"') {
        cell += '"';
        i++;
      } else {
        quoted = false;
        closed = true;
      }
    } else if (ch === "," || ch === "\n") {
      finish();
      if (ch === "\n") {
        rows.push(row);
        row = [];
      }
    } else if (closed) {
      if (ch !== " " && ch !== "\t")
        throw new SyntaxError("Unexpected text after a closing quote.");
    } else if (ch === '"') {
      if (cell.trim()) throw new SyntaxError("A quote must start a field.");
      cell = "";
      quoted = true;
    } else cell += ch;
  }
  if (quoted) throw new SyntaxError("Unclosed quoted field.");
  if (data.length && !data.endsWith("\n")) {
    finish();
    rows.push(row);
  }
  return rows;
}
function clean(source, { collapse = true, remove = true } = {}) {
  if (typeof source !== "string" || source.length > 1600)
    throw new RangeError("Use a sample of at most 1,600 characters.");
  const rows = [];
  let dropped = 0,
    changed = 0,
    flagged = 0,
    columns = 0;
  for (const raw of parseCsv(source)) {
    const cells = raw.map((text) => {
      let value = text.trim();
      if (collapse) value = value.replace(/[ \t]+/g, " ");
      if (value !== text) changed++;
      if (/^[=+\-@]/.test(value)) flagged++;
      return value;
    });
    const blank = cells.every((value) => !value);
    if (blank && (remove || !rows.length)) {
      dropped++;
      continue;
    }
    if (!rows.length) columns = cells.length;
    if (columns > 8) throw new RangeError("Use up to eight columns in this preview.");
    if (!blank && cells.length !== columns)
      throw new SyntaxError("Uneven rows. Expected " + columns + " columns.");
    rows.push(blank ? Array(columns).fill("") : cells);
  }
  return { rows, dropped, changed, flagged };
}
if (typeof module !== "undefined") module.exports = { clean, parseCsv };
