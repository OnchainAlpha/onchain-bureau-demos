"use strict";
// Only accept a short list of path tokens. Treat the item as JSON text throughout.
function readField(text, expression) {
  if (typeof text !== "string" || text.length > 4000)
    throw new Error("Provide up to 4,000 characters of JSON.");
  let value;
  try {
    value = JSON.parse(text);
  } catch {
    throw new Error("Check the input JSON.");
  }
  if (!value || Array.isArray(value) || typeof value !== "object")
    throw new Error("Use one JSON object.");
  if (typeof expression !== "string" || expression.length > 180)
    throw new Error("Enter a short field path.");
  const wrapper = expression.trim().match(/^\{\{\s*\$json(.+?)\s*\}\}$/);
  if (!wrapper) throw new Error("Start with {{ $json.body.city }} and change the field name.");
  let rest = wrapper[1].trim();
  const path = [];
  if (!rest) throw new Error("Add a field name.");
  while (rest) {
    const token = rest.match(
      /^(?:\.([A-Za-z_][A-Za-z_0-9]*)|\[(0|[1-9]\d*)\]|\['([A-Za-z_][A-Za-z_0-9 -]*)'\]|\["([A-Za-z_][A-Za-z_0-9 -]*)"\])/,
    );
    if (!token) throw new Error("Only field names and numeric indexes are supported.");
    const key = token[1] ?? token[2] ?? token[3] ?? token[4];
    if (["__proto__", "prototype", "constructor"].includes(key))
      throw new Error("Reserved key. Choose a data field.");
    const index = token[2] !== undefined;
    if (
      value === null ||
      typeof value !== "object" ||
      Array.isArray(value) !== index ||
      !Object.hasOwn(value, key)
    )
      throw new Error("Missing field or index · " + key);
    value = value[key];
    path.push(key);
    rest = rest.slice(token[0].length);
  }
  if (value !== null && typeof value === "object")
    throw new Error("Continue the path to a single value.");
  return {
    path,
    value,
    type:
      value === null
        ? "Null"
        : { number: "Number", boolean: "Boolean", string: "String" }[typeof value],
  };
}
if (typeof module !== "undefined") module.exports = { readField };
