function sampleSubmission() {
  return "Name: Jo Sample\nOrganization: Lumen Works\nEmail: events@lumen.example\nMessage: Do you have a workshop overview?\n Please include the session length.\nReply permission: Yes";
}

function parseSubmission(text) {
  if (typeof text !== "string") throw new TypeError("Expected labeled text.");
  const fields = { name: [], organization: [], email: [], message: [], "reply permission": [] };
  const warnings = [];
  let previous = "";
  text.split(/\r\n?|\n/u).forEach((line, i) => {
    if (!line.trim()) return;
    const at = line.indexOf(":");
    const key = at > 0 ? line.slice(0, at).trim().toLowerCase() : "";
    if (/^\s/u.test(line)) {
      if (previous === "message") {
        fields.message[fields.message.length - 1] += "\n" + line.trim();
        if (!Object.hasOwn(fields, key)) return;
      }
      warnings.push("Check indentation on line " + (i + 1) + ". Labels must start in column 1.");
      return;
    }
    previous = key;
    if (!Object.hasOwn(fields, key)) {
      warnings.push("Unrecognized field on line " + (i + 1) + ".");
      return;
    }
    fields[key].push(line.slice(at + 1).trim());
  });
  for (const [key, values] of Object.entries(fields)) {
    if (values.length > 1) warnings.push("Repeated " + key + " field.");
    if (["email", "message"].includes(key) && !values[0]) warnings.push("Missing " + key + ".");
  }
  if (fields.email[0] && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/u.test(fields.email[0]))
    warnings.push("Check the email format.");
  const choices = fields["reply permission"].map((x) => x.toLowerCase());
  let permission = "Not recorded";
  if (choices.includes("no")) permission = "Declined";
  else if (choices.length === 1 && choices[0] === "yes") permission = "Yes for one reply";
  else if (choices.length > 1 || choices[0]) permission = "Unclear";
  return {
    fields,
    permission,
    warnings,
    hold: permission !== "Yes for one reply" || warnings.length > 0,
  };
}

if (typeof module !== "undefined") module.exports = { parseSubmission, sampleSubmission };
