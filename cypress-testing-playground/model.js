function calculate(states, kind, expected) {
  const target = kind === "done" ? "done" : "open";
  const actual = states.filter((value) => value === target).length;
  const pass = Number.isInteger(expected) && expected >= 0 && actual === expected;
  return {
    actual,
    pass,
    chain:
      "cy.get('[data-cy=tasks]')\n  .find('[data-state=" +
      target +
      "]')\n  .should('have.length', " +
      expected +
      ")",
  };
}
if (typeof module !== "undefined") module.exports = { calculate };
