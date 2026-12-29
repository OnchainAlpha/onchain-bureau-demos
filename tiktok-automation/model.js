function initialQueue() {
  return [
    {
      title: "Clay in motion",
      caption: "A bowl starts with a single pull.",
      rights: true,
      approved: "A bowl starts with a single pull.",
    },
    { title: "Glaze test", caption: "Which glaze would you keep?", rights: false, approved: null },
    { title: "Kiln reveal", caption: "", rights: true, approved: null },
  ];
}
function calculate(clips = initialQueue()) {
  const rows = clips.map((clip) => {
    if (!clip.caption.trim()) return "Add a caption";
    if (clip.rights !== true) return "Check rights";
    if (clip.approved !== clip.caption) return "Review the edit";
    return "Ready";
  });
  const ready = rows.filter((s) => s === "Ready").length;
  return { rows, ready, held: rows.length - ready };
}
function revise(clip, caption, rights) {
  return {
    ...clip,
    caption,
    rights,
    approved: clip.caption === caption && clip.rights === rights ? clip.approved : null,
  };
}
calculate.revise = revise;
if (typeof module !== "undefined") module.exports = { calculate };
