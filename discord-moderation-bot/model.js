"use strict";
function inspectChat(message, { limit = 2, broadcast = true, links = true } = {}) {
  if (typeof message !== "string" || !Number.isSafeInteger(limit) || limit < 0)
    throw new TypeError("Provide text and a nonnegative mention limit");
  const mentions = message.match(/<@!?\d+>|(?<![\w@<])@[\w-]+/g) || [];
  const pings = mentions.filter((token) => /^@(everyone|here)$/i.test(token)).length;
  const people = mentions.length - pings;
  const urls = (message.match(/https?:\/\/[^\s<>]+/gi) || []).length;
  return [
    {
      name: "Group pings",
      on: broadcast,
      flag: broadcast && pings > 0,
      reason: pings + " broadcast mentions",
    },
    { name: "Web links", on: links, flag: links && urls > 0, reason: urls + " links in the text" },
    {
      name: "Personal mentions",
      on: true,
      flag: people > limit,
      reason: people + " mentions · limit " + limit,
    },
  ];
}
if (typeof module !== "undefined") module.exports = { inspectChat };
