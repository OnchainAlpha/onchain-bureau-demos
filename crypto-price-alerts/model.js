const prices = [98, 102, 107, 103, 109, 102, 104, 111, 113, 99, 106, 108];
function calculate(threshold, cooldown, hours) {
  if (
    !Number.isFinite(threshold) ||
    threshold < 0 ||
    !Number.isInteger(cooldown) ||
    cooldown < 0 ||
    !Number.isInteger(hours) ||
    hours < 1 ||
    hours > prices.length
  )
    throw new RangeError("Invalid alert settings");
  const alerts = [],
    suppressed = [];
  const path = prices.slice(0, hours);
  for (let i = 1; i < path.length; i++) {
    if (path[i - 1] < threshold && path[i] >= threshold) {
      const hour = i + 1;
      if (alerts.length && hour - alerts[alerts.length - 1] < cooldown) suppressed.push(hour);
      else alerts.push(hour);
    }
  }
  return { path, alerts, suppressed };
}
if (typeof module !== "undefined") module.exports = { calculate };
