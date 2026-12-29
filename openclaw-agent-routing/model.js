function calculate(channel, account, peer, enabled = true) {
  const rules = [
    {
      label: "Chat / Studio / Mira",
      target: "Project agent",
      match: enabled && channel === "Chat" && account === "Studio" && peer === "Mira",
    },
    {
      label: "Chat / Studio",
      target: "Studio agent",
      match: channel === "Chat" && account === "Studio",
    },
    { label: "Chat / any account", target: "Inbox agent", match: channel === "Chat" },
    { label: "Assigned fallback", target: "General agent", match: true },
  ];
  const index = rules.findIndex((rule) => rule.match);
  return { index, rules, target: rules[index].target };
}
if (typeof module !== "undefined") module.exports = { calculate };
