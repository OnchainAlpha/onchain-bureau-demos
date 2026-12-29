const agenda = "Workshop agenda\nRoom A · 10:00\nOpening discussion, then a short group exercise.";
function start() {
  return {
    text: agenda,
    revision: 1,
    status: "review",
    snapshot: agenda,
    history: ["Review opened for version 1."],
  };
}
function transition(state, event) {
  const { revision, status, text } = state;
  function update(changes, entry) {
    return { ...state, ...changes, history: [...state.history, entry] };
  }
  if (event.type === "edit") {
    if (typeof event.text !== "string" || event.text.length > 800)
      throw new RangeError("Choose a draft up to 800 characters.");
    if (event.text === text) return state;
    // One working revision covers all keystrokes between review checkpoints.
    if (status === "draft") return { ...state, text: event.text };
    return update(
      { status: "draft", text: event.text, snapshot: null, revision: revision + 1 },
      (status === "approved" ? "Approval cleared. " : "") +
        "Version " +
        (revision + 1) +
        " opened for editing.",
    );
  }
  if (event.revision !== revision) throw new Error("The reviewer selected a stale version.");
  if (event.type === "review" && status === "draft" && text.trim()) {
    return update(
      { status: "review", snapshot: text },
      "Review opened for version " + revision + ".",
    );
  }
  if (status === "review" && state.snapshot === text) {
    if (event.type === "approve")
      return update({ status: "approved" }, "Version " + revision + " approved.");
    if (event.type === "changes")
      return update({ status: "changes" }, "Changes requested on version " + revision + ".");
  }
  throw new Error("This decision requires a current, nonempty draft in the correct review state.");
}
if (typeof module !== "undefined") module.exports = { start, transition };
