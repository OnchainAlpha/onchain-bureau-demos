"use strict";
function previewFlow({ batch = "morning", limit = 12, bypass = false } = {}) {
  if (
    !["morning", "evening"].includes(batch) ||
    !Number.isInteger(limit) ||
    limit < 1 ||
    typeof bypass !== "boolean"
  )
    throw new Error("Choose a sample and a positive whole number of loaves");
  const orders =
    batch === "morning"
      ? [
          ["Maple", 16, true],
          ["Lark", 8, true],
          ["Pine", 20, false],
          ["Ash", 12, true],
          ["Dune", 5, false],
          ["Cove", 6, true],
        ]
      : [
          ["Reed", 10, true],
          ["Elder", 18, false],
          ["Hill", 7, true],
          ["Spruce", 25, true],
        ];
  const trace = orders.map(([name, units, confirmed]) => {
    const route = !confirmed && !bypass ? "Filtered" : units >= limit ? "Large" : "Regular";
    return { name, units, confirmed, route };
  });
  const large = trace.filter((order) => order.route === "Large").length;
  const regular = trace.filter((order) => order.route === "Regular").length;
  return {
    trace,
    large,
    regular,
    passed: large + regular,
    filtered: trace.length - large - regular,
  };
}
if (typeof module !== "undefined") module.exports = { previewFlow };
