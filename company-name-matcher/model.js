const endings = [
  "inc",
  "incorporated",
  "ltd",
  "limited",
  "llc",
  "llp",
  "plc",
  "corp",
  "corporation",
  "co",
];
function normalize(label, strip = true) {
  const cleaned = label
    .normalize("NFKC")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/\b(?:l\.l\.c|l\.l\.p|p\.l\.c)\.?(?=\s|$|,)/g, (term) => term.replace(/\./g, ""))
    .replace(/['’]/g, "");
  const words = cleaned.match(/[\p{L}\p{M}\p{N}]+/gu) || [];
  const removed = [];
  if (strip) while (words.length && endings.includes(words.at(-1))) removed.unshift(words.pop());
  return { key: words.join(" "), words, removed };
}
function compare(a, b, strip = true) {
  const left = normalize(a, strip),
    right = normalize(b, strip);
  const status =
    !left.key || !right.key ? "incomplete" : left.key === right.key ? "candidate" : "different";
  const index = left.words.findIndex((word, i) => word !== right.words[i]);
  const difference = status === "different" ? (index < 0 ? left.words.length : index) : null;
  return { left, right, status, difference };
}
if (typeof module !== "undefined") module.exports = { compare, normalize, endings };
