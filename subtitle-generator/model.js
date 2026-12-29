function stamp(ms) {
  const pair = (n) => String(n).padStart(2, "0");
  return (
    pair(Math.floor(ms / 3600000)) +
    ":" +
    pair(Math.floor(ms / 60000) % 60) +
    ":" +
    pair(Math.floor(ms / 1000) % 60) +
    "," +
    String(ms % 1000).padStart(3, "0")
  );
}
function calculate(text, seconds = 0) {
  const cues = [];
  text.split(/\r\n?|\n/).forEach((value, i) => {
    if (!value.trim()) return;
    const m = value
      .trim()
      .match(/^(\d{1,5}(?:\.\d{1,3})?)\s*[-–]\s*(\d{1,5}(?:\.\d{1,3})?)\s+(.+)$/);
    if (!m) throw new RangeError("Check timestamps and text on line " + (i + 1) + ".");
    const start = Math.round(Number(m[1]) * 1000),
      end = Math.round(Number(m[2]) * 1000);
    if (end <= start) throw new RangeError("End must follow start on line " + (i + 1) + ".");
    if (cues.length && cues.at(-1).end > start)
      throw new RangeError("Overlap or out-of-order cue on line " + (i + 1) + ".");
    cues.push({ start, end, text: m[3] });
  });
  if (!cues.length) throw new RangeError("Add at least one caption.");
  const srt =
    cues
      .map((cue, i) => [i + 1, stamp(cue.start) + " --> " + stamp(cue.end), cue.text].join("\r\n"))
      .join("\r\n\r\n") + "\r\n";
  const now = Math.round(seconds * 1000);
  return {
    srt,
    duration: cues.at(-1).end / 1000,
    count: cues.length,
    active: cues.find((c) => c.start <= now && now < c.end)?.text || "",
  };
}
if (typeof module !== "undefined") module.exports = { calculate };
