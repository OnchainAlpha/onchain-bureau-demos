function calculate(voted, support, quorum, approval) {
  if (
    ![voted, support, quorum, approval].every(Number.isInteger) ||
    voted < 0 ||
    voted > 1000 ||
    [support, quorum, approval].some((n) => n < 0 || n > 100)
  )
    throw new RangeError("Invalid vote");
  const yes = Math.round((voted * support) / 100);
  const needed = Math.ceil((voted * approval) / 100);
  const turnout = voted >= quorum * 10 && voted > 0;
  return {
    yes,
    no: voted - yes,
    absent: 1000 - voted,
    needed,
    turnout,
    pass: turnout && yes >= needed,
  };
}
if (typeof module !== "undefined") module.exports = { calculate };
