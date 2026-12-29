function samplePlan() {
  return { start: 3, gap: 2, last: 4, weekdays: true, event: "none" };
}
function sequencePlan({ start, gap, last, weekdays, event }) {
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const limits = new Map([
    ["none", 3],
    ["reply", 1],
    ["late", 2],
    ["pause", 1],
    ["blocked", 0],
  ]);
  if (
    !Number.isInteger(start) ||
    start < 0 ||
    start > 6 ||
    typeof weekdays !== "boolean" ||
    !limits.has(event)
  )
    throw new Error("Invalid schedule settings.");
  if (![gap, last].every((n) => Number.isInteger(n) && n >= 1 && n <= 30))
    throw new Error("Use calendar gaps from 1 to 30 days.");
  let offset = 0;
  const plan = [];
  for (const delay of [0, gap, last].slice(0, limits.get(event))) {
    offset += delay;
    const target = (start + offset) % 7;
    const moved = weekdays && target >= 5 ? 7 - target : 0;
    offset += moved;
    plan.push({ offset, day: days[(start + offset) % 7], moved });
  }
  return plan;
}

if (typeof module !== "undefined") module.exports = { sequencePlan, samplePlan };
