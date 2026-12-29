const sessions = {
  saturday: "Saturday · 10:00 UTC · Poster design",
  sunday: "Sunday · 14:00 UTC · Print lab",
};
function dispatch(input) {
  const [token, ...args] = input.trim().split(/\s+/);
  const command = token.toLowerCase();
  const reply = (ok, handler, message) => ({ command, args, ok, handler, message });
  switch (command) {
    case "/help":
      if (args.length) return reply(false, "Help", "Use /help without arguments.");
      return reply(true, "Help", "Try /teams 17 4 or /session Sunday.");
    case "/session": {
      const day = args[0]?.toLowerCase();
      if (args.length !== 1 || !Object.hasOwn(sessions, day))
        return reply(false, "Schedule", "Choose one day, Saturday or Sunday.");
      return reply(true, "Schedule", sessions[day]);
    }
    case "/teams": {
      if (args.length !== 2)
        return reply(false, "Team builder", "Enter both the member count and the team count.");
      if (!args.every((s) => /^[1-9]\d?$/.test(s)))
        return reply(
          false,
          "Team builder",
          "Use two positive whole numbers without leading zeros.",
        );
      const [members, count] = args.map(Number);
      if (members < 2 || members > 60 || count < 2 || count > 8 || count > members)
        return reply(
          false,
          "Team builder",
          "Use 2–60 members and 2–8 teams, with at least one member per team.",
        );
      const sizes = Array.from(
        { length: count },
        (_, i) => Math.floor(members / count) + (i < members % count ? 1 : 0),
      );
      return reply(true, "Team builder", "Team sizes · " + sizes.join(" / "));
    }
    default:
      return reply(false, "Fallback", "Unknown command. Try /help.");
  }
}
if (typeof module !== "undefined") module.exports = { dispatch };
