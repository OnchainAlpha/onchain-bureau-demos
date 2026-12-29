const test = require("node:test");
const assert = require("node:assert/strict");
const { findInboxes } = require("./model.js");

test("lists role addresses with unique line references", () => {
  assert.deepEqual(
    findInboxes("Press: Press@Lumen.example, press@lumen.example.\n<press@lumen.example>"),
    [{ address: "press@lumen.example", domain: "lumen.example", lines: [1, 2], mentions: 3 }],
  );
});
test("organization filtering excludes subdomains and suffix lookalikes", () => {
  const text = "help@sola.example help@newsola.example help@docs.sola.example";
  assert.deepEqual(
    findInboxes(text, "SOLA.example").map((r) => r.address),
    ["help@sola.example"],
  );
});
test("no invented addresses, malformed addresses or personal names", () => {
  assert.deepEqual(
    findInboxes(
      "lumen.example Rae@lumen.example help@@x.example info@a..example unreal+team@a.example",
    ),
    [],
  );
  assert.throws(() => findInboxes(null));
});
