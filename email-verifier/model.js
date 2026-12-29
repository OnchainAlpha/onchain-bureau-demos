// Deliberately narrow format for single unquoted ASCII addresses.
function checkEmail(input) {
  if (typeof input !== "string") throw new TypeError("Expected an address string.");
  const parts = input.split("@");
  const structure = [];
  const mailbox = [];
  const domain = [];
  if (!input) structure.push("Enter an address.");
  else {
    if (/\s/u.test(input)) structure.push("Remove whitespace from the address.");
    if (parts.length !== 2) structure.push("Use exactly one @ separator.");
    if (input.length > 254) structure.push("Address exceeds 254 characters.");
  }
  if (parts.length === 2) {
    const [name, host] = parts;
    if (!name) mailbox.push("Mailbox is empty.");
    if (name.length > 64) mailbox.push("Mailbox exceeds 64 characters.");
    if (name.startsWith(".") || name.endsWith("."))
      mailbox.push("Mailbox starts or ends with a dot.");
    if (name.includes("..")) mailbox.push("Mailbox has consecutive dots.");
    if (/[^a-zA-Z0-9.!#$%&'*+/=?^_{}|~-]/u.test(name))
      mailbox.push("Mailbox contains a character outside this checker’s format.");
    const labels = host.split(".");
    if (!host) domain.push("Domain is empty.");
    else if (labels.length < 2) domain.push("Use a dotted domain name.");
    else if (labels.some((label) => !label)) domain.push("Domain has an empty label.");
    else if (labels.some((label) => label.length > 63))
      domain.push("Domain label exceeds 63 characters.");
    else if (labels.some((label) => label.startsWith("-") || label.endsWith("-")))
      domain.push("A domain label starts or ends with a hyphen.");
    else if (!labels.every((label) => /^[a-zA-Z0-9-]+$/u.test(label)))
      domain.push("Domain labels must use ASCII letters, digits or hyphens.");
    else if (!/^[a-zA-Z]{2,}$/u.test(labels.at(-1)))
      domain.push("This checker expects a final label with at least two letters.");
  }
  const issues = [...structure, ...mailbox, ...domain];
  return {
    passes: issues.length === 0,
    issues,
    structure,
    mailbox,
    domain,
    parts: parts.length === 2 ? parts : null,
  };
}

if (typeof module !== "undefined") module.exports = { checkEmail };
