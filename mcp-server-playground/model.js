function toolExample(name) {
  if (name === "list") return { jsonrpc: "2.0", id: 1, method: "tools/list" };
  return {
    jsonrpc: "2.0",
    id: 2,
    method: "tools/call",
    params: { name, arguments: { text: "Launch notes for product teams" } },
  };
}

function dispatch(request) {
  const record = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
  const id =
    typeof request?.id === "string" || Number.isSafeInteger(request?.id) ? request.id : null;
  const error = (code, message) => ({ jsonrpc: "2.0", id, error: { code, message } });
  const ok = (result) => ({ jsonrpc: "2.0", id, result });
  if (
    !record(request) ||
    id === null ||
    request.jsonrpc !== "2.0" ||
    typeof request.method !== "string"
  )
    return error(-32600, "Expected one JSON-RPC request with an ID.");
  const tools = [
    ["count_words", "Count whitespace-separated words."],
    ["make_slug", "Convert an ASCII title to a URL slug."],
  ].map(([name, description]) => ({
    name,
    description,
    inputSchema: {
      type: "object",
      properties: { text: { type: "string", minLength: 1 } },
      required: ["text"],
      additionalProperties: false,
    },
  }));
  if (request.params !== undefined && !record(request.params))
    return error(-32602, "Use a parameter object.");
  if (request.method === "tools/list") return ok({ tools });
  if (request.method !== "tools/call") return error(-32601, "Unsupported method.");
  const name = request.params?.name;
  if (!tools.some((t) => t.name === name)) return error(-32602, "Unknown tool.");
  const args = request.params.arguments;
  const answer = (text, isError = false) => ok({ content: [{ type: "text", text }], isError });
  if (
    !record(args) ||
    Object.keys(args).length !== 1 ||
    typeof args.text !== "string" ||
    !args.text.trim()
  )
    return answer("Provide a nonempty text argument.", true);
  if (name === "count_words") {
    const count = args.text.trim().split(/\s+/u).length;
    return answer(count + (count === 1 ? " word" : " words"));
  }
  const slug = args.text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return slug ? answer(slug) : answer("Use a title containing ASCII letters or numbers.", true);
}

if (typeof module !== "undefined") module.exports = { dispatch, toolExample };
