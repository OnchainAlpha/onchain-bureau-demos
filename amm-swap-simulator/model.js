// The input fee is in basis points. The opening quote is $10 per token.
function quoteSwap(amount, reserve, fee) {
  if (
    ![amount, reserve, fee].every(Number.isFinite) ||
    amount <= 0 ||
    reserve <= 0 ||
    fee < 0 ||
    fee >= 10000
  )
    throw new RangeError("Use positive input and reserves with a fee below 10,000 basis points.");
  const feePaid = (amount * fee) / 10000;
  const effective = amount - feePaid;
  const impact = effective / (reserve + effective);
  const output = (reserve / 10) * impact;
  const average = amount / output;
  if (!(output > 0) || !Number.isFinite(average))
    throw new RangeError("Use amounts in the model range.");
  return { spotTokens: amount / 10, afterFee: effective / 10, feePaid, impact, output, average };
}

if (typeof module !== "undefined") module.exports = { quoteSwap };
