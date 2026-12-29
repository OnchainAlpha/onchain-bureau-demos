"use strict";
function captionTags(text, limit = 6, order = "popular") {
  if (
    typeof text !== "string" ||
    !Number.isInteger(limit) ||
    limit < 1 ||
    limit > 10 ||
    !["popular", "first"].includes(order)
  )
    throw new Error("Choose a caption, a tag limit from 1 to 10 and a sort order.");
  const stop = new Set(
    "this that these those about from into with your their there here what when where which have were just some very more then been over will today they them".split(
      " ",
    ),
  );
  const clean = text
    .normalize("NFC")
    .toLowerCase()
    .replace(/https?:\/\/\S+|www\.\S+|\S*@\S+/gu, " ");
  const words = clean.match(/[\p{L}\p{M}]+/gu) || [];
  const counts = new Map();
  for (const word of words) {
    const letters = word.match(/\p{L}/gu)?.length ?? 0;
    if (letters < 4 || stop.has(word)) continue;
    counts.set(word, (counts.get(word) || 0) + 1);
  }
  const rows = Array.from(counts, ([word, count]) => ({ tag: "#" + word, count }));
  if (order === "popular") rows.sort((a, b) => b.count - a.count);
  return { unique: rows.length, tags: rows.slice(0, limit) };
}
if (typeof module !== "undefined") module.exports = { captionTags };
