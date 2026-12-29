function scheduleGrid(chrome, firefox, firstDuration) {
  if (
    ![chrome, firefox].every((n) => Number.isInteger(n) && n >= 0 && n <= 4) ||
    !Number.isInteger(firstDuration) ||
    firstDuration < 1 ||
    firstDuration > 20
  )
    throw new RangeError("Choose 0–4 slots and a 1–20 second duration.");
  const slots = [];
  for (const [browser, count] of [
    ["Chrome", chrome],
    ["Firefox", firefox],
  ]) {
    for (let i = 1; i <= count; i++)
      slots.push({ name: browser + " " + i, browser, free: 0, jobs: [] });
  }
  const unassigned = [];
  const jobs = [
    ["A", "Chrome", firstDuration],
    ["B", "Firefox", 5],
    ["C", "Chrome", 4],
    ["D", "Firefox", 4],
    ["E", "Chrome", 3],
  ];
  for (const [id, browser, duration] of jobs) {
    let chosen = null;
    for (const slot of slots)
      if (slot.browser === browser && (!chosen || slot.free < chosen.free)) chosen = slot;
    if (!chosen) {
      unassigned.push({ id, browser, duration });
      continue;
    }
    const start = chosen.free;
    chosen.free += duration;
    chosen.jobs.push({ id, browser, duration, start, end: chosen.free });
  }
  return {
    slots,
    unassigned,
    finish: Math.max(0, ...slots.map((s) => s.free)),
    assigned: jobs.length - unassigned.length,
  };
}

if (typeof module !== "undefined") module.exports = { scheduleGrid };
