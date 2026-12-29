const test = require("node:test");
const assert = require("node:assert/strict");
const { defineTool, checkArguments } = require("./model.js");

test("optional fields and required fields", () => {
  const values = { query: "launch" };
  assert.deepEqual(checkArguments(defineTool("limit", "integer", false), values), []);
  assert.deepEqual(checkArguments(defineTool("limit", "integer", true), values), [
    "Missing limit.",
  ]);
});
test("rejects extra keys, wrong types and out of range numbers", () => {
  const tool = defineTool("limit", "integer", true);
  for (const limit of [0, 51, 2.1, "2"])
    assert.ok(checkArguments(tool, { query: "lab", limit }).length);
  assert.equal(checkArguments(tool, { query: "lab", limit: 50 }).length, 0);
  assert.equal(checkArguments(tool, { query: "", limit: 1, constructor: "x" }).length, 2);
});
test("boolean false is a real argument and duplicate names fail", () => {
  const tool = defineTool("all", "boolean", true);
  assert.deepEqual(checkArguments(tool, { query: "notes", all: false }), []);
  assert.throws(() => defineTool("query", "integer", false));
  assert.throws(() => defineTool("not valid", "string", false));
  assert.ok(checkArguments(tool, []).length);
});
