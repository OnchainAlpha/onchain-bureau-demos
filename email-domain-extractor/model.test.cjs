const test = require("node:test");
const assert = require("node:assert/strict");
const { domainSummary } = require("./model.js");

test("counts rows and case-normalized domains without lowercasing mailbox names", () => {
  const text = "help@sola.example\nhelp@SOLA.example\nHelp@sola.example\nteam@a.sola.example";
  const all = domainSummary(text);
  assert.equal(all.total, 4);
  assert.equal(all.distinct, 3);
  assert.deepEqual(all.groups[0], { domain: "sola.example", count: 3, share: 0.75, duplicates: 1 });
  assert.equal(domainSummary(text, true).groups[0].share, 2 / 3);
});
test("skips non-address rows and preserves original line numbers", () => {
  const report = domainSummary(
    "\nBad input\nteam@a..example\nhelp@lumen.example\nh@@sola.example\n",
  );
  assert.deepEqual(report.skipped, [2, 3, 5]);
  assert.equal(report.total, 1);
});
test("empty lists have no groups, and ties sort by domain", () => {
  assert.deepEqual(domainSummary("").groups, []);
  assert.equal(domainSummary("a@b.example\nb@a.example").groups[0].domain, "a.example");
  assert.throws(() => domainSummary(null));
});
