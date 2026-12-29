// Each amount is in whole dollars. Multiplying by percentage points gives cents.
function forecast(stages, target) {
  if (!Number.isInteger(target) || target < 1 || target > 10000000)
    throw new RangeError("Choose a positive dollar goal up to ten million.");
  let open = 0;
  const contributions = stages.map(({ amount, chance }) => {
    if (
      !Number.isInteger(amount) ||
      amount < 0 ||
      amount > 1000000 ||
      !Number.isInteger(chance) ||
      chance < 0 ||
      chance > 100
    )
      throw new RangeError("Enter whole dollars up to one million and a percentage from 0 to 100.");
    open += amount;
    return amount * chance;
  });
  const cents = contributions.reduce((a, b) => a + b, 0);
  return {
    open,
    contributions: contributions.map((n) => n / 100),
    expected: cents / 100,
    gap: (target * 100 - cents) / 100,
  };
}
if (typeof module !== "undefined") module.exports = { forecast };
