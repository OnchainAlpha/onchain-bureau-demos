const roles = [
  { id: "print", label: "Printmaking", symbol: "◆", group: "topics" },
  { id: "paper", label: "Paper craft", symbol: "◈", group: "topics" },
  { id: "ink", label: "Ink drawing", symbol: "✳", group: "topics" },
  { id: "morning", label: "Morning", symbol: "☀", group: "times" },
  { id: "evening", label: "Evening", symbol: "☾", group: "times" },
];
function react(active, id, confirm = false) {
  const lookup = (key) => roles.find((role) => role.id === key);
  const chosen = lookup(id);
  if (
    !chosen ||
    active.some((key) => !lookup(key)) ||
    new Set(active).size !== active.length ||
    active.filter((key) => lookup(key).group === "times").length > 1
  )
    throw new Error("Choose a valid role set.");
  if (active.includes(id)) return { active: active.filter((key) => key !== id), status: "removed" };
  const previous = chosen.group === "times" && active.find((key) => lookup(key).group === "times");
  if (previous && confirm !== true)
    return { active: [...active], status: "conflict", previous, requested: id };
  return {
    active: [...active.filter((key) => key !== previous), id],
    status: previous ? "replaced" : "added",
  };
}
if (typeof module !== "undefined") module.exports = { react, roles };
