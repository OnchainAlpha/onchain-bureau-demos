const test = require("node:test");
const assert = require("node:assert/strict");
const { planOutreach, exampleBrief } = require("./model.js");

test("a fictional brief produces two personalized drafts", () => {
  const brief = Object.freeze(exampleBrief());
  const { drafts, message } = planOutreach(brief);
  assert.equal(drafts.length, 2);
  assert.ok(drafts[0].includes(brief.context));
  assert.ok(drafts.every((text) => text.includes(brief.name) && text.includes(brief.resource)));
  assert.match(message, /5 days/);
});

test("declining a reminder leaves one draft", () => {
  for (const reminder of [undefined, false, "yes"]) {
    assert.equal(planOutreach({ ...exampleBrief(), reminder }).drafts.length, 1);
  }
  assert.match(planOutreach({ ...exampleBrief(), days: 1 }).message, /1 day\./);
});

test("a reply or opt-out suppresses all planned messages", () => {
  for (const state of ["replied", "opted-out"]) {
    assert.deepEqual(planOutreach({ ...exampleBrief(), state }).drafts, []);
  }
  assert.throws(() => planOutreach({ ...exampleBrief(), state: "unknown" }));
});

test("incomplete inputs produce no drafts and invalid days are rejected", () => {
  for (const key of ["name", "context", "resource"]) {
    assert.deepEqual(planOutreach({ ...exampleBrief(), [key]: " " }).drafts, []);
  }
  for (const days of [0, 1.1, 31, "two"])
    assert.throws(() => planOutreach({ ...exampleBrief(), days }));
  assert.match(
    planOutreach({ ...exampleBrief(), resource: " a   map. " }).drafts[0],
    /I have a map\. Would/,
  );
});
