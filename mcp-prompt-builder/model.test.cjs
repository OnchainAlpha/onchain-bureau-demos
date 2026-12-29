const test = require("node:test");
const assert = require("node:assert/strict");
const { listPrompts, getPrompt } = require("./model.js");

test("the optional audience uses a default", () => {
  const prompt = listPrompts().result.prompts[0];
  assert.equal(prompt.arguments.filter((a) => a.required).length, 2);
  const [message] = getPrompt(prompt.name, { topic: "Pilot", evidence: "Four returns" }).result
    .messages;
  assert.equal(message.role, "user");
  assert.match(message.content.text, /the project team/);
});
test("different templates preserve literal inputs", () => {
  const args = { topic: "{{example}}", evidence: "Two responses", audience: "designers" };
  const result = getPrompt("interview_guide", args).result.messages[0].content.text;
  assert.match(result, /three neutral questions/);
  assert.ok(result.includes("{{example}}"));
  assert.ok(result.includes("designers"));
});
test("unknown, incomplete and nonstring arguments return errors", () => {
  for (const args of [
    null,
    {},
    [],
    { topic: "x", evidence: 1 },
    { topic: " ", evidence: "a" },
    { topic: "x", evidence: "a", extra: "b" },
  ])
    assert.equal(getPrompt("pilot_review", args).error.code, -32602);
  assert.equal(getPrompt("absent", {}).error.code, -32602);
});
