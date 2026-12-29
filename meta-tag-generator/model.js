function pageUrl(raw) {
  const s = String(raw ?? "").trim();
  if (!/^https?:\/\/[^/]/i.test(s) || /[\s\\\u0000-\u001f]/.test(s)) return "";
  try {
    const u = new URL(s);
    if (u.username || u.password || s.includes("#") || u.href.length >= 2048) return "";
    return u.href;
  } catch {
    return "";
  }
}
function escapeMarkup(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
function calculate(title, description, raw, og = true) {
  const url = pageUrl(raw);
  if (!url || !title.trim() || !description.trim())
    return {
      metric: "Check input",
      text: "",
      status: "Enter a title, description and absolute HTTP or HTTPS URL without a fragment.",
    };
  const t = escapeMarkup(title.trim()),
    d = escapeMarkup(description.trim()),
    u = escapeMarkup(url);
  const tags = [
    "<title>" + t + "</title>",
    '<meta name="description" content="' + d + '">',
    '<link rel="canonical" href="' + u + '">',
  ];
  if (og)
    for (const [key, value] of [
      ["title", t],
      ["description", d],
      ["url", u],
      ["type", "website"],
    ])
      tags.push('<meta property="og:' + key + '" content="' + value + '">');
  return {
    metric: tags.length + " tags",
    count: tags.length,
    text: tags.join("\n"),
    status:
      tags.length +
      " tags · " +
      Array.from(title.trim()).length +
      " title characters · " +
      Array.from(description.trim()).length +
      " description characters",
  };
}
if (typeof module !== "undefined") module.exports = { calculate };
