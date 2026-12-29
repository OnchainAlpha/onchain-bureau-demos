"use strict";
function mapPayload(text, fields = ["sku", "count", "zone"]) {
  if (typeof text !== "string" || text.length > 4000)
    throw new Error("Provide up to 4,000 characters of JSON.");
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    throw new Error("Check the JSON syntax. Use double quotes and remove trailing commas.");
  }
  if (!body || typeof body !== "object" || Array.isArray(body))
    throw new Error("Use one JSON object as the body.");
  if (
    !Array.isArray(fields) ||
    fields.length !== 3 ||
    !fields.every((key) => typeof key === "string")
  )
    throw new Error("Choose three source fields.");
  const inputs = new Map(
    Object.entries(body).filter(
      ([key, value]) => key.trim() && value !== null && typeof value !== "object",
    ),
  );
  const missing = [];
  const output = Object.fromEntries(
    ["product", "quantity", "location"].map((name, i) => {
      const source = fields[i];
      if (!inputs.has(source)) {
        missing.push(name);
        return [name, null];
      }
      return [name, inputs.get(source)];
    }),
  );
  return { keys: [...inputs.keys()], output, missing };
}
if (typeof module !== "undefined") module.exports = { mapPayload };
