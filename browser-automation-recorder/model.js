function calculate(tape) {
  const box = { color: "Mint", ribbon: false, cards: 0 };
  for (const event of tape.slice(0, 12)) {
    if (event.action === "color" && ["Mint", "Peach", "Indigo"].includes(event.value))
      box.color = event.value;
    if (event.action === "ribbon" && typeof event.value === "boolean") box.ribbon = event.value;
    if (event.action === "card") box.cards++;
  }
  return box;
}
if (typeof module !== "undefined") module.exports = { calculate };
