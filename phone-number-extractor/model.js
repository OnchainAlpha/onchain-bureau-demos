// A deliberately limited local pattern with optional country prefix and extension.
function extractNumbers(text, group = true) {
  if (typeof text !== "string" || typeof group !== "boolean")
    throw new TypeError("Expected text and a grouping choice.");
  const pattern =
    /(?<![\p{L}\d+(-])(?:\+?1[ .-]?)?(?:\(([2-9]\d{2})\)|([2-9]\d{2}))[ .-]?([2-9]\d{2})[ .-]?(\d{4})(?:\s*(?:ext\.?|x)\s*(\d{1,6}))?(?![\p{L}\d]|-\d)/giu;
  const rows = [];
  const groups = new Map();
  text.split(/\r\n?|\n/u).forEach((line, i) => {
    for (const match of line.matchAll(pattern)) {
      const digits = (match[1] || match[2]) + match[3] + match[4];
      const extension = match[5] || "";
      const key = digits + "#" + extension;
      const source = { line: i + 1, original: match[0] };
      if (group && groups.has(key)) groups.get(key).sources.push(source);
      else {
        const row = { digits, extension, sources: [source] };
        rows.push(row);
        groups.set(key, row);
      }
    }
  });
  return rows;
}
function formatNumber(record, digitsOnly = false) {
  const digits = record.digits;
  if (!/^\d{10}$/u.test(digits)) throw new Error("Expected ten digits.");
  return digitsOnly
    ? digits
    : digits.slice(0, 3) + "-" + digits.slice(3, 6) + "-" + digits.slice(6);
}

if (typeof module !== "undefined") module.exports = { extractNumbers, formatNumber };
