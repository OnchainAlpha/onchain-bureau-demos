"use strict";
function classifyComment(comment) {
  if (typeof comment !== "string") throw new TypeError("Use a fictional comment");
  const text = comment.toLowerCase().replace(/’/g, "'").replace(/\s+/g, " ").trim();
  const hold = (state, reason) => ({ state, reason, draft: "" });
  if (!text) return hold("Waiting", "Add a comment to start.");
  if (
    /\b(?:stop|unsubscribe|opt(?: (?:me|us))?[ -]?out|leave me alone|remove (?:me|us)|no thanks|no more|don'?t|do not|never contact)\b/.test(
      text,
    )
  )
    return hold("Opt-out", "Opt-out detected. Leave this comment unanswered.");
  if (
    /\b(dm|dms|pm|message|private|privately|inbox|e-?mail|phone|call me|text me|whatsapp)\b|@/.test(
      text,
    )
  )
    return hold("Human review", "Private contact mentioned. No direct message is drafted.");
  const price = /\b(price|cost|fee|how much)\b/.test(text);
  const hours = /\b(when|time|hours|start)\b/.test(text);
  if (price === hours)
    return hold(
      "Human review",
      price ? "Two topics matched. Ask a person to review." : "No supported topic matched.",
    );
  return price
    ? {
        state: "Price",
        reason: "Matched a price question.",
        draft: "The Saturday class is $35, including all materials.",
      }
    : {
        state: "Hours",
        reason: "Matched a timing question.",
        draft: "The Saturday workshop runs from 10 am to noon.",
      };
}
if (typeof module !== "undefined") module.exports = { classifyComment };
