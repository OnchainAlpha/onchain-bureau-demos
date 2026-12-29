function calculate(goal, limit) {
  const books = [
    { id: "maps", title: "Night maps", format: "PDF", shelf: "Atlas · 06" },
    { id: "trail", title: "Trail guide", format: "Audio", shelf: "Outdoors · 18" },
  ];
  const book = books.find((item) => item.id === goal);
  const plan = book
    ? [
        ["Search", book.title],
        ["Filter", book.format],
        ["Open", "Catalog record"],
        ["Return shelf", book.shelf],
      ]
    : [
        ["Search", "Coral index"],
        ["Filter", "Print"],
        ["Report", "No match"],
      ];
  const budget = Number.isFinite(limit) ? Math.max(0, Math.trunc(limit)) : 0;
  const actions = plan.slice(0, budget);
  const done = actions.length === plan.length;
  return { actions, needed: plan.length, done, answer: done ? plan.at(-1)[1] : null };
}
if (typeof module !== "undefined") module.exports = { calculate };
