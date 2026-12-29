function defineTool(field, type, required) {
  if (typeof field !== "string" || !/^[a-zA-Z][a-zA-Z0-9_]{0,31}$/.test(field) || field === "query")
    throw new Error(
      "Choose a distinct field of 1–32 letters, digits or underscores starting with a letter.",
    );
  if (!["integer", "boolean", "string"].includes(type) || typeof required !== "boolean")
    throw new Error("Choose a supported type and required state.");
  const rule =
    type === "integer"
      ? { type, minimum: 1, maximum: 50 }
      : type === "string"
        ? { type, minLength: 1 }
        : { type };
  return {
    name: "search_notes",
    description: "Find fictional notes matching a query.",
    inputSchema: {
      type: "object",
      properties: { query: { type: "string", minLength: 1 }, [field]: rule },
      required: required ? ["query", field] : ["query"],
      additionalProperties: false,
    },
  };
}

// Only for schemas returned by defineTool.
function checkArguments(tool, values) {
  if (!values || typeof values !== "object" || Array.isArray(values)) return ["Use a JSON object."];
  const schema = tool.inputSchema;
  const issues = [];
  for (const key of schema.required)
    if (!Object.hasOwn(values, key)) issues.push("Missing " + key + ".");
  for (const [key, value] of Object.entries(values)) {
    if (!Object.hasOwn(schema.properties, key)) {
      issues.push("Unknown field " + key + ".");
      continue;
    }
    const rule = schema.properties[key];
    if (
      rule.type === "integer" &&
      (!Number.isInteger(value) || value < rule.minimum || value > rule.maximum)
    )
      issues.push(key + " must be an integer from 1 to 50.");
    if (rule.type === "boolean" && typeof value !== "boolean")
      issues.push(key + " must be a boolean.");
    if (rule.type === "string" && (typeof value !== "string" || value.length < rule.minLength))
      issues.push(key + " must be a nonempty string.");
  }
  return issues;
}

if (typeof module !== "undefined") module.exports = { defineTool, checkArguments };
