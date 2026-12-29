"use strict";
function clipPlan(view = "desktop", shape = "wide", x, y) {
  if (!["desktop", "narrow"].includes(view) || !["wide", "square", "full"].includes(shape))
    throw new Error("Choose a viewport and crop shape.");
  const [w, h] = view === "desktop" ? [800, 500] : [420, 480];
  const [width, height] = shape === "full" ? [w, h] : shape === "wide" ? [360, 210] : [240, 240];
  const maxX = w - width,
    maxY = h - height;
  const offset = (n, max) => {
    if (n === undefined) return Math.floor(max / 2);
    if (!Number.isInteger(n)) throw new Error("Offsets must be integers.");
    return Math.min(max, Math.max(0, n));
  };
  return {
    viewport: { width: w, height: h },
    clip: { x: offset(x, maxX), y: offset(y, maxY), width, height },
    maxX,
    maxY,
  };
}
if (typeof module !== "undefined") module.exports = { clipPlan };
