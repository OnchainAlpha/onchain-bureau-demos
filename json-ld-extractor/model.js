"use strict";
function extractRecords(text, type = "") {
  if (typeof text !== "string" || text.length > 16000)
    throw new Error("Provide up to 16,000 characters of JSON.");
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error("Check the JSON syntax. Use double quotes and remove trailing commas.");
  }
  if (!data || typeof data !== "object") throw new Error("Start with a JSON object or array.");
  const records = [];
  function visit(value, path, depth) {
    if (!value || typeof value !== "object") return;
    if (depth > 32) throw new Error("This example accepts up to 32 levels of nesting.");
    if (Array.isArray(value)) {
      value.forEach((v, i) => visit(v, path + "[" + i + "]", depth + 1));
      return;
    }
    const list = Array.isArray(value["@type"]) ? value["@type"] : [value["@type"]];
    const types = list.filter((v) => typeof v === "string" && v.trim());
    if (types.length)
      records.push({
        types,
        name: typeof value.name === "string" && value.name.trim() ? value.name : "Unnamed",
        id: typeof value["@id"] === "string" ? value["@id"] : "",
        path,
      });
    for (const [key, child] of Object.entries(value)) {
      if (key === "@context" || key === "@type") continue;
      if (key.length > 128) throw new Error("Use field names of at most 128 characters.");
      visit(
        child,
        path + (/^[A-Za-z_][A-Za-z0-9_]*$/.test(key) ? "." + key : "[" + JSON.stringify(key) + "]"),
        depth + 1,
      );
    }
  }
  visit(data, "$", 0);
  return {
    total: records.length,
    rows: records.filter((record) => !type || record.types.includes(type)),
  };
}
if (typeof module !== "undefined") module.exports = { extractRecords };
