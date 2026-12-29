// Commands describe a local work session. Nothing leaves the page.
function startSession() {
  return {
    minutes: 45,
    tasks: [
      { id: 1, title: "Read the partner brief", minutes: 10, done: false },
      { id: 2, title: "Prepare a launch checklist", minutes: 30, done: false },
      { id: 3, title: "Review community questions", minutes: 15, done: false },
    ],
  };
}

function planSession({ minutes, tasks }) {
  let left = minutes;
  const scheduled = [],
    deferred = [];
  for (const task of tasks) {
    if (task.done) continue;
    if (task.minutes > left) deferred.push(task);
    else {
      scheduled.push({ ...task, start: minutes - left });
      left -= task.minutes;
    }
  }
  return { scheduled, deferred, left };
}

function runCommand(session, text) {
  const cmd = text.trim();
  const match = /^(add|plan)\s+(\d{1,3})m(?:\s+(.+))?$/i.exec(cmd);
  const mark = /^(done|reopen)\s+(\d+)$/i.exec(cmd);
  if (match) {
    const [, verb, length, title] = match;
    const minutes = Number(length);
    if (!minutes || minutes > 480) throw new RangeError("Choose 1 to 480 minutes.");
    if (verb.toLowerCase() === "plan" && !title) return { ...session, minutes };
    if (verb.toLowerCase() === "add" && title) {
      const task = { id: session.tasks.length + 1, title, minutes, done: false };
      return { ...session, tasks: [...session.tasks, task] };
    }
  }
  if (mark) {
    const id = Number(mark[2]);
    if (!session.tasks.some((task) => task.id === id))
      throw new RangeError("Use a task number shown in the list.");
    const done = mark[1].toLowerCase() === "done";
    return {
      ...session,
      tasks: session.tasks.map((task) => (task.id === id ? { ...task, done } : task)),
    };
  }
  throw new Error("Try add 10m Check notes, plan 30m, done 1 or reopen 1.");
}
if (typeof module !== "undefined") module.exports = { startSession, planSession, runCommand };
