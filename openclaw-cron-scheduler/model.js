const schedules = new Map([
  ["1-5", [1, 2, 3, 4, 5]],
  ["*", [0, 1, 2, 3, 4, 5, 6]],
  ["1", [1]],
  ["5", [5]],
  ["0,6", [0, 6]],
]);
function calculate(days, time, from) {
  const stamp = new Date(from + "Z");
  if (
    !schedules.has(days) ||
    !/^([01]\d|2[0-3]):[0-5]\d$/.test(time) ||
    !/^20\d\d-\d\d-\d\dT\d\d:\d\d$/.test(from) ||
    !Number.isFinite(stamp.valueOf()) ||
    stamp.toISOString().slice(0, 16) !== from
  )
    throw new RangeError("Check date and time");
  const [h, m] = time.split(":").map(Number);
  const cursor = new Date(stamp);
  cursor.setUTCHours(h, m, 0, 0);
  const dates = [];
  while (dates.length < 5) {
    if (cursor > stamp && schedules.get(days).includes(cursor.getUTCDay()))
      dates.push(cursor.toISOString().slice(0, 16));
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }
  return { expression: [m, h, "*", "*", days].join(" "), dates };
}
if (typeof module !== "undefined") module.exports = { calculate };
