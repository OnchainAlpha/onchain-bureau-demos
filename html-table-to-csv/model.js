"use strict";
function encodeCell(value) {
  const raw = String(value ?? "");
  const guarded = /^[\s\u0000-\u001f\u200b]*[=+\-@＝＋－＠]|^[\t\r\n]/u.test(raw);
  const text = guarded ? "'" + raw : raw;
  return {
    value: /[",\r\n]|^\s|\s$/.test(text) ? '"' + text.replace(/"/g, '""') + '"' : text,
    guarded,
  };
}
function tableToCsv(matrix, columns) {
  if (
    !Array.isArray(matrix) ||
    !matrix.length ||
    !Array.isArray(matrix[0]) ||
    !matrix.every((row) => Array.isArray(row) && row.length === matrix[0].length)
  )
    throw new Error("Provide a rectangular table with headers.");
  if (
    !Array.isArray(columns) ||
    new Set(columns).size !== columns.length ||
    columns.some((n) => !Number.isInteger(n) || n < 0 || n >= matrix[0].length)
  )
    throw new Error("Choose valid columns once each.");
  if (!columns.length) return { csv: "", guarded: 0 };
  let guarded = 0;
  const lines = matrix.map((row) =>
    columns
      .map((index) => {
        const cell = encodeCell(row[index]);
        if (cell.guarded) guarded++;
        return cell.value;
      })
      .join(","),
  );
  return { csv: lines.join("\r\n"), guarded };
}
if (typeof module !== "undefined") module.exports = { tableToCsv, encodeCell };
