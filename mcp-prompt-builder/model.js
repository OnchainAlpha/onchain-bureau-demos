const templates = [
  {
    name: "pilot_review",
    title: "Pilot review",
    description: "Summarize evidence and identify missing observations.",
    task: "Separate observations from assumptions. Suggest one follow-up measurement.",
  },
  {
    name: "interview_guide",
    title: "Interview guide",
    description: "Design a short interview based on the pilot.",
    task: "Write three neutral questions about the participant’s experience. Avoid suggesting an answer.",
  },
];
function listPrompts() {
  const prompts = templates.map(({ name, title, description }) => ({
    name,
    title,
    description,
    arguments: [
      { name: "topic", description: "Subject of the pilot", required: true },
      { name: "evidence", description: "Observed facts", required: true },
      { name: "audience", description: "Intended reader", required: false },
    ],
  }));
  return { jsonrpc: "2.0", id: 1, result: { prompts } };
}
function getPrompt(name, args) {
  const failure = (message) => ({ jsonrpc: "2.0", id: 2, error: { code: -32602, message } });
  const tpl = templates.find((t) => t.name === name);
  if (!tpl) return failure("Unknown prompt.");
  if (
    !args ||
    typeof args !== "object" ||
    Array.isArray(args) ||
    Object.entries(args).some(
      ([k, v]) => !["topic", "evidence", "audience"].includes(k) || typeof v !== "string",
    )
  )
    return failure("Expected named string arguments.");
  for (const key of ["topic", "evidence"])
    if (!Object.hasOwn(args, key) || !args[key].trim()) return failure("Missing " + key + ".");
  const audience =
    Object.hasOwn(args, "audience") && args.audience.trim()
      ? args.audience.trim()
      : "the project team";
  const text = `Prepare a ${tpl.title.toLowerCase()} for ${audience}.\n\nTopic: ${args.topic.trim()}\nEvidence: ${args.evidence.trim()}\n\n${tpl.task}`;
  return {
    jsonrpc: "2.0",
    id: 2,
    result: {
      description: tpl.description,
      messages: [{ role: "user", content: { type: "text", text } }],
    },
  };
}

if (typeof module !== "undefined") module.exports = { listPrompts, getPrompt };
