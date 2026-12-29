const documents = [
  {
    name: "Workshop brief",
    uri: "brief://studio/workshop",
    mimeType: "text/plain",
    text: "Design a workshop for eight first-time wallet users.\n\nUse fictional balances. Ask each participant to explain the next action before they tap.",
  },
  {
    name: "Pilot results",
    uri: "brief://studio/pilot",
    mimeType: "application/json",
    text: JSON.stringify({ participants: 8, completed: 6, askedForHelp: 2 }, null, 2),
  },
  {
    name: "Review checklist",
    uri: "brief://studio/review",
    mimeType: "text/markdown",
    text: "# Review checklist\n\n- Confirm the sample size.\n- Describe observed behavior.\n- Separate observations from assumptions.",
  },
];
function listResources() {
  return {
    jsonrpc: "2.0",
    id: 1,
    result: { resources: documents.map(({ name, uri, mimeType }) => ({ name, uri, mimeType })) },
  };
}
function readResource(uri) {
  const doc = documents.find((d) => d.uri === uri);
  if (!doc)
    return { jsonrpc: "2.0", id: 2, error: { code: -32002, message: "Resource not found." } };
  return {
    jsonrpc: "2.0",
    id: 2,
    result: { contents: [{ uri, mimeType: doc.mimeType, text: doc.text }] },
  };
}

if (typeof module !== "undefined") module.exports = { listResources, readResource };
