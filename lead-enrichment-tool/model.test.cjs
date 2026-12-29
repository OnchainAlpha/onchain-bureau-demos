const test = require("node:test");
const assert = require("node:assert/strict");
const { enrich, directory } = require("./model.js");
test("case and prefix handling preserve the line number", () => {
  const sample = " \nWWW.ReedLoom.example ";
  const result = enrich(sample);
  assert.equal(result.rows[0].line, 2);
  assert.equal(result.rows[0].company.team, 42);
  assert.equal(enrich(sample, false).rows[0].status, "unmatched");
});
test("unknown domains and subdomains are never guessed", () => {
  const run = enrich("empty.example\nother.reedloom.example\nreedloom.example");
  assert.equal(run.matched, 1);
  assert.equal(run.rows[0].company, null);
});
test("only plain example domains are accepted and blank lines are skipped", () => {
  for (const input of [
    "bad domain",
    "--.example",
    "reedloom.example/path",
    "bad..example",
    "example",
  ]) {
    assert.equal(enrich(input).rows[0].status, "invalid");
  }
  assert.deepEqual(enrich(" \n\t").rows, []);
});
test("duplicate rows stay separate and do not mutate the source", () => {
  const run = enrich("reedloom.example\nreedloom.example");
  assert.equal(run.matched, 2);
  run.rows[0].company.team = 0;
  assert.equal(run.rows[1].company.team, 42);
});
