// Fee inputs and output amounts use integer gwei. Gas is the amount consumed.
function calculate(gas, base, priority, cap) {
  if (
    ![gas, base, priority, cap].every((n) => Number.isSafeInteger(n) && n >= 0 && n <= 10000000) ||
    gas === 0
  )
    throw new RangeError("Check gas and fee limits");
  if (base > cap || priority > cap) return { ready: false, price: 0, fee: 0, burn: 0, tip: 0 };
  const tip = Math.min(priority, cap - base);
  return {
    ready: true,
    price: base + tip,
    fee: gas * (base + tip),
    burn: gas * base,
    tip: gas * tip,
  };
}
if (typeof module !== "undefined") module.exports = { calculate };
