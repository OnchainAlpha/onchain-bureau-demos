function initializeSession(features, older = false) {
  const version = "2025-11-25";
  const offered = older ? "2025-06-18" : version;
  const allowed = ["tools", "resources", "prompts"];
  if (
    !Array.isArray(features) ||
    features.some((f) => !allowed.includes(f)) ||
    typeof older !== "boolean"
  )
    throw new TypeError("Select known capabilities.");
  const enabled = allowed.filter((key) => features.includes(key));
  const request = {
    jsonrpc: "2.0",
    id: 1,
    method: "initialize",
    params: {
      protocolVersion: version,
      capabilities: {},
      clientInfo: { name: "demo-client", version: "1.0.0" },
    },
  };
  const response = {
    jsonrpc: "2.0",
    id: request.id,
    result: {
      protocolVersion: offered,
      capabilities: Object.fromEntries(enabled.map((key) => [key, {}])),
      serverInfo: { name: "demo-server", version: "1.0.0" },
    },
  };
  const trace = [request, response];
  if (offered !== version) return { trace, ready: false, methods: [] };
  trace.push({ jsonrpc: "2.0", method: "notifications/initialized" });
  return { trace, ready: true, methods: enabled.map((key) => key + "/list") };
}

if (typeof module !== "undefined") module.exports = { initializeSession };
