const template =
  "Welcome to {club}, {member}! The starter table has paper, ink and a short studio guide.";
function preview({
  member,
  wording = template,
  credit = false,
  permission = false,
  optedOut = false,
  reviewed = null,
}) {
  if (!["Sprig", "Pebble", "Marble"].includes(member))
    throw new Error("Choose a fictional member.");
  const count = Number(credit === true) + Number(permission === true);
  const hold = (status) => ({ status, count, copy: "", key: null });
  if (optedOut) return hold("Opted out");
  if (
    !wording.trim() ||
    wording.length > 400 ||
    /[{}]/.test(wording.replace(/\{(?:member|club)\}/g, ""))
  )
    return hold("Check the template");
  const copy = wording.replaceAll("{member}", member).replaceAll("{club}", "Larkspur Print Club");
  if (count < 2) return { status: "Awaiting rules", count, copy, key: null };
  // Tie review to this member and exact text, including whitespace.
  const key = JSON.stringify([member, wording, copy]);
  return { status: reviewed === key ? "Wording reviewed" : "Ready for review", count, copy, key };
}
if (typeof module !== "undefined") module.exports = { preview, template };
