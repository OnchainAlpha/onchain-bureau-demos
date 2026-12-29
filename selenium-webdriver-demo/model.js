function bookingTest(target, form) {
  for (const state of [target, form]) {
    if (!["morning", "afternoon"].includes(state.session) || typeof state.kit !== "boolean")
      throw new TypeError("Select a session and a kit state.");
  }
  const sessionOK = target.session === form.session;
  const kitOK = target.kit === form.kit;
  return {
    sessionOK,
    kitOK,
    passed: Number(sessionOK) + Number(kitOK),
    total: (form.session === "morning" ? 20 : 25) + (form.kit ? 5 : 0),
  };
}

if (typeof module !== "undefined") module.exports = { bookingTest };
