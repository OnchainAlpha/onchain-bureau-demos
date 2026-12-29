const test = require("node:test");
const assert = require("node:assert/strict");
const { captionTags } = require("./model.js");
test("repeated words count once with their full frequency", () => {
  const r = captionTags("Clay, POTTERY #pottery. Clay! pottery");
  assert.deepEqual(r.tags, [
    { tag: "#pottery", count: 3 },
    { tag: "#clay", count: 2 },
  ]);
  assert.equal(r.unique, 2);
});
test("stable ties and first occurrence order are visible before truncation", () => {
  const r = captionTags("Tools clay clay glazes", 1, "first");
  assert.equal(r.unique, 3);
  assert.equal(r.tags[0].tag, "#tools");
  assert.equal(captionTags("Tools clay").tags[0].tag, "#tools");
});
test("skips URLs, mentions, filler and short words", () => {
  assert.equal(captionTags("with @sample https://craft.example/topic art").unique, 0);
  assert.equal(captionTags("café cafe\u0301").tags[0].count, 2);
  assert.throws(() => captionTags("text", 0));
});
