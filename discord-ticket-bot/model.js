function queue() {
  return [
    { id: 101, category: "Venue", question: "Which door leads to the print studio?" },
    { id: 102, category: "Materials", question: "Is recycled paper available?" },
    { id: 103, category: "Schedule", question: "When does the poster workshop end?" },
    { id: 104, category: "Venue", question: "Where is the coat rack?" },
  ].map((item) => ({
    ...item,
    status: "Open",
    owner: null,
    history: ["Created in " + item.category],
  }));
}
function transition(ticket, action, desk) {
  if (!["Maple", "Cedar"].includes(desk)) throw new Error("Choose a sample desk.");
  let status, owner;
  if (action === "claim" && ticket.status === "Open") {
    status = "Claimed";
    owner = desk;
  } else if (action === "resolve" && ticket.status === "Claimed" && ticket.owner === desk) {
    status = "Resolved";
    owner = desk;
  } else if (action === "reopen" && ticket.status === "Resolved") {
    status = "Open";
    owner = null;
  } else throw new Error("This desk cannot perform that transition.");
  return {
    ...ticket,
    status,
    owner,
    history: [...ticket.history, desk + " · " + (action === "reopen" ? "Reopened" : status)],
  };
}
if (typeof module !== "undefined") module.exports = { queue, transition };
