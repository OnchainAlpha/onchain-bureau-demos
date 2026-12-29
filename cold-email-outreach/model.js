function sampleContext() {
  return {
    name: "Sam",
    fact: "Your next workshop covers wallet safety.",
    offer: "I made a one-page exercise that lets beginners practice without real funds.",
    sender: "Ari",
    blocked: false,
  };
}

function composeEmail({ name, fact, offer, sender, blocked }) {
  if (blocked !== false) return "";
  const fields = [name, fact, offer, sender].map((x) =>
    typeof x === "string" ? x.trim().replace(/\s+/gu, " ") : "",
  );
  if (fields.some((x) => !x)) return "";
  const [to, detail, help, from] = fields;
  const sentence = (s) => (/[.!?]$/u.test(s) ? s : s + ".");
  return `Hi ${to},\n\n${sentence(detail)} ${sentence(help)}\n\nWould you like a copy? If this isn’t useful, let me know and I’ll stop here.\n\n${from}`;
}

if (typeof module !== "undefined") module.exports = { composeEmail, sampleContext };
