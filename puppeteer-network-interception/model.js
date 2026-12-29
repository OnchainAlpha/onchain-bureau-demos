"use strict";
function modelRequests(policy = "allow", blockFont = false) {
  if (!["allow", "images", "mock"].includes(policy) || typeof blockFont !== "boolean")
    throw new Error("Choose a supported asset policy");
  const manifest = [
    ["index.html", "document", 12],
    ["theme.css", "stylesheet", 8],
    ["studio.woff2", "font", 40],
    ["cover.webp", "image", 280],
    ["gallery.webp", "image", 140],
    ["app.js", "script", 20],
  ];
  const counts = { keep: 0, block: 0, mock: 0 };
  const rows = manifest.map(([name, type, kb]) => {
    let action = "keep";
    if (type === "image" && policy !== "allow") action = policy === "images" ? "block" : "mock";
    if (type === "font" && blockFont) action = "block";
    const after = action === "block" ? 0 : action === "mock" ? 2 : kb;
    counts[action]++;
    return { name, type, kb, action, after };
  });
  const before = rows.reduce((sum, row) => sum + row.kb, 0);
  const total = rows.reduce((sum, row) => sum + row.after, 0);
  return { rows, counts, before, total, saved: before - total };
}
if (typeof module !== "undefined") module.exports = { modelRequests };
