function mergeRows(template, table) {
  if (typeof template !== "string" || !template.trim()) throw new Error("Write a template.");
  if (typeof table !== "string") throw new Error("Provide a table.");
  const lines = table.split(/\r\n?|\n/u).filter((line) => line.trim());
  if (lines.length < 2) throw new Error("Include a header and at least one data row.");
  if (lines.length > 51) throw new Error("Preview at most 50 rows.");
  const split = (line) => line.split("|").map((cell) => cell.trim());
  const headers = split(lines[0]);
  if (
    headers.some((key) => !/^[A-Za-z]\w*$/u.test(key)) ||
    new Set(headers).size !== headers.length
  )
    throw new Error("Use unique field names beginning with a letter.");
  const pattern = /\{\{\s*([A-Za-z]\w*)\s*\}\}/gu;
  if (/[{}]/u.test(template.replace(pattern, "")))
    throw new Error("Use double braces around each field name.");
  const keys = [...new Set(Array.from(template.matchAll(pattern), (match) => match[1]))];
  if (!keys.length) throw new Error("Add a field such as {{name}}.");
  return lines.slice(1).map((line, i) => {
    const cells = split(line);
    if (cells.length > headers.length) throw new Error("Extra column in row " + (i + 1) + ".");
    const values = new Map(headers.map((key, index) => [key, cells[index]]));
    const missing = keys.filter((key) => !values.get(key));
    return {
      missing,
      text: missing.length ? "" : template.replace(pattern, (_, key) => values.get(key)),
    };
  });
}

if (typeof module !== "undefined") module.exports = { mergeRows };
