function calculate(title, address, description) {
  const clean = (value) => String(value ?? "").trim();
  const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
  const escape = (value) => value.replace(/[&<>"]/g, (chr) => entities[chr]);
  const heading = clean(title),
    text = clean(description);
  return {
    title: heading,
    address: clean(address),
    description: text,
    titleLength: Array.from(heading).length,
    descriptionLength: Array.from(text).length,
    tags:
      "<title>" +
      escape(heading) +
      '</title>\n<meta name="description" content="' +
      escape(text) +
      '">',
  };
}
if (typeof module !== "undefined") module.exports = { calculate };
