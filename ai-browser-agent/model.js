function calculate(prompt) {
  const targets = ["Trail guide", "Bird guide", "Park map"];
  const [verb, ...words] = String(prompt).trim().toLowerCase().split(/\s+/);
  const valid = verb === "open" && words.length > 0 && words.every((word) => /^[a-z]+$/.test(word));
  const matches = valid
    ? targets.filter((name) => words.every((word) => name.toLowerCase().split(" ").includes(word)))
    : [];
  return {
    targets,
    matches,
    choice: matches.length === 1 ? matches[0] : null,
    status: !valid
      ? "Use Open + name"
      : matches.length === 0
        ? "No target"
        : matches.length > 1
          ? "Clarify the name"
          : "Opened " + matches[0],
  };
}
if (typeof module !== "undefined") module.exports = { calculate };
