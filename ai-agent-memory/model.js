const notes = [
  { title: "Venue guide", age: 30, text: "The workshop venue has a capacity of 40 seats." },
  { title: "Room update", age: 1, text: "The workshop venue now has a projector." },
  { title: "Packing list", age: 7, text: "Bring workshop badges and printed agendas." },
  { title: "Library desk", age: 0, text: "Library returns go to the east desk." },
];
function terms(text) {
  return new Set(text.toLowerCase().match(/[\p{L}\p{N}]+/gu) || []);
}
function search(query, recency = 25, items = notes) {
  if (!Number.isFinite(recency) || recency < 0 || recency > 100)
    throw new RangeError("Choose a recency percentage from 0 to 100.");
  const words = terms(query),
    weight = recency / 100;
  const ranked = [];
  for (const note of items) {
    if (!Number.isFinite(note.age) || note.age < 0)
      throw new RangeError("Age must be a nonnegative day count.");
    const tokens = terms(note.text);
    const matched = [...words].filter((word) => tokens.has(word));
    if (!matched.length) continue;
    const relevance = matched.length / words.size;
    const freshness = 30 / (30 + note.age);
    const score = (1 - weight) * relevance + weight * freshness;
    ranked.push({ ...note, matched, relevance, freshness, score });
  }
  return ranked.sort((a, b) => b.score - a.score || a.age - b.age);
}
if (typeof module !== "undefined") module.exports = { search, notes };
