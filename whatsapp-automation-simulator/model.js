const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
function routeSupport({ day, hour, topic, human, optOut }) {
  if (
    !Number.isInteger(day) ||
    day < 0 ||
    day > 6 ||
    !Number.isInteger(hour) ||
    hour < 0 ||
    hour > 23
  )
    throw new RangeError("Choose a weekday and hour.");
  if (
    !["access", "booking", "billing"].includes(topic) ||
    typeof human !== "boolean" ||
    typeof optOut !== "boolean"
  )
    throw new TypeError("Use a topic and explicit handoff and opt-out choices.");
  const open = day < 5 && hour >= 9 && hour < 17;
  if (optOut) return { open, queue: null, next: null, reason: "Contact opted out." };
  const handoff = human || topic === "billing";
  const queue = handoff
    ? "Human support"
    : topic === "booking"
      ? "Booking desk"
      : "Information desk";
  const reason = human
    ? "A person was requested."
    : topic === "billing"
      ? "A person reviews billing questions."
      : "The question has a dedicated desk.";
  let nextDay = day + (hour >= 17 ? 1 : 0);
  while (nextDay % 7 >= 5) nextDay++;
  const next = open ? "Now" : weekdays[nextDay % 7] + " 09:00";
  return { open, queue, next, reason };
}

if (typeof module !== "undefined") module.exports = { routeSupport };
