// The labels and reminder are for the reviewer. Nothing here schedules a task.
function exampleBrief() {
  return {
    name: "Rae",
    context: "you wanted to compare wallet onboarding flows",
    resource: "a two-page checklist for testing a first deposit",
    days: 5,
    state: "open",
    reminder: true,
  };
}

function planOutreach(brief) {
  const clean = (s) => (typeof s === "string" ? s.trim().replace(/\s+/gu, " ") : "");
  const { days, state, reminder } = brief;
  if (!["open", "replied", "opted-out"].includes(state))
    throw new RangeError("Invalid conversation state.");
  if (!Number.isInteger(days) || days < 1 || days > 30)
    throw new RangeError("Choose 1 to 30 days.");
  if (state !== "open")
    return {
      drafts: [],
      message:
        state === "replied"
          ? "A reply ends the sequence. Review their answer first."
          : "Opted out. Stop all outreach.",
    };

  const name = clean(brief.name);
  const context = clean(brief.context).replace(/[.!?]+$/u, "");
  const resource = clean(brief.resource).replace(/[.!?]+$/u, "");
  if (!name || !context || !resource)
    return { drafts: [], message: "Complete the name, context and offer to see a draft." };

  const drafts = [
    `Hi ${name}, you mentioned ${context}. I have ${resource}. Would you like me to share it here?`,
  ];
  if (reminder === true) {
    drafts.push(
      `Hi ${name}, is ${resource} still useful? If your plans have changed, I’ll leave it here.`,
    );
  }
  return {
    drafts,
    message:
      drafts.length === 2
        ? `2 drafts for review. Recheck the conversation after ${days} ${days === 1 ? "day" : "days"}.`
        : "1 draft for review. No follow-up planned.",
  };
}

if (typeof module !== "undefined") module.exports = { planOutreach, exampleBrief };
