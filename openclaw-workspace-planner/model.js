const reference = [
  {
    note: "Check the glossary before each edit.",
    file: "AGENTS.md",
    why: "A repeatable working procedure.",
  },
  {
    note: "Speak plainly and avoid hype.",
    file: "SOUL.md",
    why: "The assistant’s tone and manner.",
  },
  {
    note: "The user prefers dates in day-month order.",
    file: "USER.md",
    why: "A preference of the person being helped.",
  },
  { note: "Call the assistant Juniper.", file: "IDENTITY.md", why: "The assistant’s name." },
];
function calculate(choices) {
  if (!Array.isArray(choices) || choices.length !== reference.length)
    throw new RangeError("Choose one file per note");
  const rows = reference.map((item, i) => ({
    ...item,
    selected: choices[i],
    match: choices[i] === item.file,
  }));
  return {
    rows,
    correct: rows.filter((r) => r.match).length,
    remaining: rows.filter((r) => !r.selected).length,
  };
}
if (typeof module !== "undefined") module.exports = { calculate };
