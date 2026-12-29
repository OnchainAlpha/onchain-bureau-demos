const test = require("node:test");
const assert = require("node:assert/strict");
const { examplePost, analyzePost, cleanSpacing } = require("./model.js");

test("line breaks, paragraphs and Unicode code points", () => {
  assert.deepEqual(analyzePost("Hi 🌍\r\n\r\n#UX"), {
    characters: 9,
    words: 3,
    paragraphs: 2,
    firstLine: "Hi 🌍",
    firstLineLength: 4,
    hashtags: 1,
  });
  assert.equal(analyzePost("one\ntwo\n \nthree").paragraphs, 2);
  assert.equal(analyzePost("C# x#y #Café #테스트").hashtags, 2);
});

test("blank input and an empty opening line", () => {
  assert.equal(analyzePost(" \n\t").paragraphs, 0);
  assert.equal(analyzePost("").words, 0);
  assert.equal(analyzePost("\nMy opener").firstLine, "");
  assert.throws(() => analyzePost(null));
});

test("formatting normalizes extra spaces but keeps intentional line breaks", () => {
  const cleaned = cleanSpacing("  a  b  \r\n c\n  \n\n  d\t\t#Test   ");
  assert.equal(cleaned, "a b\nc\n\nd #Test");
  assert.equal(cleanSpacing(cleaned), cleaned);
  assert.equal(cleanSpacing(examplePost()), examplePost());
  assert.equal(analyzePost(examplePost()).hashtags, 2);
});
