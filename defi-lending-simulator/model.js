// Fixed deposit of 10 tokens. Threshold is in percentage points.
function loanHealth(price, debt, threshold) {
  if (
    ![price, debt, threshold].every(Number.isFinite) ||
    price <= 0 ||
    debt < 0 ||
    threshold <= 0 ||
    threshold > 100
  )
    throw new RangeError("Use a positive price, nonnegative debt and a threshold in (0, 100].");
  const value = 10 * price;
  const adjusted = (value * threshold) / 100;
  const buffer = adjusted - debt;
  const factor = debt ? adjusted / debt : null;
  const boundaryPrice = debt ? debt / ((10 * threshold) / 100) : null;
  if (
    !Number.isFinite(adjusted) ||
    (debt && (!Number.isFinite(factor) || !Number.isFinite(boundaryPrice)))
  )
    throw new RangeError("Use smaller values.");
  const status = debt === 0 ? "debt-free" : buffer < 0 ? "below" : buffer === 0 ? "at" : "above";
  return { value, adjusted, buffer, factor, boundaryPrice, status };
}

if (typeof module !== "undefined") module.exports = { loanHealth };
