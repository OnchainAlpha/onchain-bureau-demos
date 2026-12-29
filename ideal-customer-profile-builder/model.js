const companies = [
  ["Willow Loom", "Software", 46, "Europe"],
  ["Cobalt Fern", "Software", 99, "Europe"],
  ["Citrine Pike", "Software", 25, "Asia"],
  ["Frostlight Row", "Software", 70, "Americas"],
  ["Garnet Oak", "Software", 24, "Europe"],
  ["Cedar Shuttle", "Logistics", 61, "Europe"],
  ["Gentle Cove", "Design", 100, "Asia"],
  ["Wren Parcel", "Logistics", 17, "Americas"],
];
function profile({ sector = "Any", size = "Any", region = "Any" } = {}, rows = companies) {
  const sizes = { small: [1, 24], medium: [25, 99], large: [100, Infinity], Any: [1, Infinity] };
  if (!Object.hasOwn(sizes, size)) throw new RangeError("Choose a supported employee band.");
  const [lower, upper] = sizes[size];
  const matches = [],
    outside = [];
  for (const [name, industry, employees, area] of rows) {
    if (!Number.isInteger(employees) || employees < 1)
      throw new RangeError("Use a positive whole employee count.");
    const missed = [];
    if (sector !== "Any" && sector !== industry) missed.push("sector");
    if (employees < lower || employees > upper) missed.push("size");
    if (region !== "Any" && region !== area) missed.push("region");
    const item = { name, industry, employees, area, missed };
    if (missed.length) outside.push(item);
    else matches.push(item);
  }
  return { matches, outside: outside.sort((a, b) => a.missed.length - b.missed.length) };
}
if (typeof module !== "undefined") module.exports = { profile, companies };
