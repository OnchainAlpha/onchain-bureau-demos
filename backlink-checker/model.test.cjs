const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () =>
  assert.equal(calculate("fern.example", "reed.example | fern.example | ugc").hosts, 1));
test("host matching excludes subdomains and suffixes", () => {
  const r = calculate(
    "FERN.example.",
    "a.example | fern.example.blog\nb.example|www.fern.example\nc.example|https://fern.example/one",
  );
  assert.equal(r.links.length, 1);
  assert.equal(r.unrelated, 2);
});
test("repeated links preserve rel tags and share one referring host", () => {
  const r = calculate(
    "b.example",
    "a.example\tb.example\tNOFOLLOW ugc,nofollow\na.example/path|b.example",
  );
  assert.equal(r.hosts, 1);
  assert.equal(r.links.length, 2);
  assert.deepEqual(r.links[0].tags, ["nofollow", "ugc"]);
  assert.deepEqual(r.links[1].tags, []);
});
test("internal hosts and invalid lines", () => {
  const r = calculate(
    "a.example",
    "a.example|a.example\n\nbad\nftp://c.example|a.example\nhttps://name@c.example|a.example",
  );
  assert.equal(r.internal, 1);
  assert.deepEqual(r.invalid, [3, 4, 5]);
});
test("bad target", () => assert.equal(calculate("other", "a.example|a.example").domain, null));
