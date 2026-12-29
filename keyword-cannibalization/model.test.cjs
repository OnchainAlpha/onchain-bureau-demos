const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () =>
  assert.equal(calculate("boots | /shop | 50\nboots | /guide | 30", 10).flags.length, 1));
test("sum repeated paths before thresholding", () =>
  assert.equal(
    calculate("boots|/shop|6\nBoots|/shop|4\nBOOTS|/tips|11").flags[0].pages[1].impressions,
    10,
  ));
test("one distinct path stays unflagged", () =>
  assert.deepEqual(calculate("boots|/shop|50\nboots|/shop|60").flags, []));
test("reject external URLs and malformed counts", () =>
  assert.equal(
    calculate("a|//host|10\nb|/x|-2\nc|https://example.org|2\nd|/path?q=1|2\ne||").invalid,
    5,
  ));
test("only list pages above the cutoff", () =>
  assert.equal(calculate("a|/x|20\na|/y|30\na|/z|9").flags[0].pages.length, 2));
test("keep path case", () => assert.equal(calculate("A|/Guide|40\na|/guide|22").flags.length, 1));
