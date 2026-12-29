"use strict";
function pickupConversation(history = []) {
  if (!Array.isArray(history)) throw new Error("Provide a list of shopper choices.");
  const states = {
    home: ["Welcome", "What would you like to check at Paper Finch?", ["pickup", "hours", "help"]],
    pickup: [
      "Pickup",
      "Choose a pickup window to preview the collection instructions.",
      ["early", "late", "help"],
    ],
    hours: [
      "Hours",
      "The studio counter is open from 10 am to 5 pm on Saturday.",
      ["pickup", "help"],
    ],
    early: [
      "Morning",
      "For morning pickup, come to the front counter between 10 am and noon. Wait for shop confirmation before travelling.",
      ["change", "help"],
    ],
    late: [
      "Afternoon",
      "For afternoon pickup, use the side counter between 2 pm and 5 pm. Wait for shop confirmation before travelling.",
      ["change", "help"],
    ],
    help: [
      "Handoff",
      "A team member would need to check this request. Please keep personal details out of the chat.",
      [],
    ],
    stop: ["Stopped", "", []],
  };
  const labels = {
    pickup: "Plan a pickup",
    hours: "Shop hours",
    help: "Ask a person",
    early: "Morning",
    late: "Afternoon",
    change: "Change window",
    stop: "Stop",
  };
  let state = "home";
  const trail = [states.home[0]];
  const chat = [{ role: "shop", text: states.home[1] }];
  for (const choice of history) {
    if (state === "stop" || (!states[state][2].includes(choice) && choice !== "stop"))
      throw new Error("That option is unavailable at this step.");
    chat.push({ role: "shopper", text: labels[choice] });
    state = choice === "change" ? "pickup" : choice;
    trail.push(states[state][0]);
    if (states[state][1]) chat.push({ role: "shop", text: states[state][1] });
  }
  const [, draft, choices] = states[state];
  return { state, trail, chat, draft, choices: choices.map((id) => ({ id, label: labels[id] })) };
}
if (typeof module !== "undefined") module.exports = { pickupConversation };
