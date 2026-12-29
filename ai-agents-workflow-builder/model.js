const scenarios = {
  launch: {
    brief: "Draft a launch update for the community.",
    facts: ["The pilot has 20 seats."],
    draft: "The pilot has 20 seats. Ask the team for a place.",
  },
  partner: {
    brief: "Compare two partners for a workshop.",
    facts: ["Team A offers a venue.", "Team B offers two instructors."],
    draft: "Team A can host. Team B can teach. Confirm their dates.",
  },
};

function simulate({
  task = "launch",
  source = true,
  research = true,
  check = true,
  editor = true,
  budget = 5,
} = {}) {
  if (!Object.hasOwn(scenarios, task) || !Number.isInteger(budget) || budget < 1 || budget > 6)
    throw new RangeError("Choose a workflow and a budget of 1–6 steps.");
  const { brief, facts, draft } = scenarios[task];
  const steps = [];
  let evidence = false;
  function step(agent, output) {
    if (steps.length === budget) return false;
    steps.push({ agent, output });
    return true;
  }
  const finish = (status) => ({ brief, steps, status });
  if (research) {
    const notes = source ? facts : ["Missing source"];
    for (const fact of notes) if (!step("Research", fact)) return finish("Budget exhausted");
    evidence = source;
  }
  if (!step("Writer", evidence ? draft : "Request evidence before drafting."))
    return finish("Budget exhausted");
  if (
    check &&
    !step(
      "Fact check",
      evidence ? "Draft backed by the supplied notes." : "Unsupported claims held.",
    )
  )
    return finish("Budget exhausted");
  if (!evidence) return finish("Evidence required");
  if (!check) return finish("Fact check required");
  if (editor && !step("Editor", "Handoff prepared. No external actions."))
    return finish("Budget exhausted");
  return finish("Ready for human review");
}
if (typeof module !== "undefined") module.exports = { simulate };
