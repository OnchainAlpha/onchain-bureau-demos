// Round at every handoff so fractional people never enter the next step.
function plan(sales, qualify, meet, close) {
  if (![sales, qualify, meet, close].every((v) => Number.isInteger(v) && v >= 1 && v <= 100))
    throw new RangeError("Choose whole numbers from 1 to 100.");
  const meetings = Math.ceil((sales * 100) / close);
  const qualified = Math.ceil((meetings * 100) / meet);
  const leads = Math.ceil((qualified * 100) / qualify);
  return { leads, qualified, meetings, sales };
}
if (typeof module !== "undefined") module.exports = { plan };
