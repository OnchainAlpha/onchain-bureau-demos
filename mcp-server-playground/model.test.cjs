const test = require("node:test");
const assert = require("node:assert/strict");
const { dispatch, toolExample } = require("./model.js");

test("lists two tools and keeps the caller ID", () => {
  const list = dispatch(toolExample("list"));
  assert.deepEqual(
    list.result.tools.map((t) => t.name),
    ["count_words", "make_slug"],
  );
  assert.equal(dispatch({ ...toolExample("count_words"), id: "job" }).id, "job");
});
test("local transforms handle repeated whitespace and punctuation", () => {
  assert.equal(dispatch(toolExample("count_words")).result.content[0].text, "5 words");
  const req = toolExample("make_slug");
  req.params.arguments.text = "  Hello,  team! ";
  assert.equal(dispatch(req).result.content[0].text, "hello-team");
});
test("malformed requests, unknown tools and tool failures differ", () => {
  assert.equal(dispatch(null).error.code, -32600);
  assert.equal(dispatch(toolExample("constructor")).error.code, -32602);
  const req = toolExample("count_words");
  req.params.arguments.text = "";
  assert.equal(dispatch(req).result.isError, true);
  assert.equal(dispatch({ ...req, method: "unknown" }).error.code, -32601);
});
