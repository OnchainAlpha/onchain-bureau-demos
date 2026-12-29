function inspectSubject(text, width) {
  if (typeof text !== "string" || !Number.isInteger(width) || width < 2)
    throw new TypeError("Use text and at least two preview positions.");
  const subject = text.trim().replace(/\s+/gu, " ");
  const chars = Array.from(subject);
  const clipped = chars.length > width;
  const flags = [];
  if (!subject) flags.push("Write a subject.");
  if (/^(?:re|fw|fwd)\s*:/iu.test(subject))
    flags.push("Keep a reply or forward prefix only for a real thread.");
  if (/[!?]{2,}/u.test(subject)) flags.push("Repeated punctuation can distract from the topic.");
  if (/\b[A-Z]{4,}\b/u.test(subject)) flags.push("Check whether an all-caps word is necessary.");
  if (/\{\{[^}]+\}\}/u.test(subject)) flags.push("Replace unfinished merge fields.");
  return {
    preview: clipped ? chars.slice(0, width - 1).join("") + "…" : subject,
    characters: chars.length,
    clipped,
    flags,
  };
}

if (typeof module !== "undefined") module.exports = { inspectSubject };
