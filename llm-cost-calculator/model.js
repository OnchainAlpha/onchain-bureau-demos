function estimate({ daily, input, output, cache }, [regular, cached, generated]) {
  for (const n of [daily, input, output])
    if (!Number.isInteger(n) || n < 0 || n > 10000000)
      throw new RangeError("Use whole volumes from 0 to 10 million.");
  for (const n of [regular, cached, generated])
    if (!Number.isFinite(n) || n < 0 || n > 100000)
      throw new RangeError("Use rates from $0 to $100,000.");
  if (!Number.isFinite(cache) || cache < 0 || cache > 100)
    throw new RangeError("Use 0–100% cache share.");
  const factor = (30 * daily) / 1000000;
  const read = factor * input * (1 - cache / 100) * regular;
  const reuse = factor * input * (cache / 100) * cached;
  const write = factor * output * generated;
  return { read, reuse, write, total: read + reuse + write };
}
if (typeof module !== "undefined") module.exports = { estimate };
