// Fixed HTML fixture, in document order. Only leaf elements have direct text.
const tree = [
  { tag: "section", id: "morning", text: "" },
  { tag: "h3", id: "print", text: "Print lab" },
  { tag: "button", id: "early", text: "Choose morning" },
  { tag: "section", id: "afternoon", text: "" },
  { tag: "h3", id: "paper", text: "Paper lab" },
  { tag: "button", id: "later", text: "Choose afternoon" },
];
function matchFixture(expression) {
  if (typeof expression !== "string") throw new TypeError("Enter a locator.");
  const query = expression
    .trim()
    .match(
      /^\/\/(\*|[a-z][a-z0-9-]*)(?:\[\s*(?:@([a-z][a-z0-9-]*)|(text\(\)))\s*=\s*(?:'([^']*)'|"([^"]*)")\s*\])?$/u,
    );
  if (!query) throw new Error("Unsupported XPath. Try a tag, attribute or exact text.");
  const [, tag, attribute, byText, single, double] = query;
  const value = single ?? double;
  return tree
    .filter((node) => {
      if (tag !== "*" && node.tag !== tag) return false;
      if (attribute) return attribute === "id" && node.id === value;
      if (byText) return node.text !== "" && node.text === value;
      return true;
    })
    .map((node) => ({ ...node }));
}

if (typeof module !== "undefined") module.exports = { matchFixture };
