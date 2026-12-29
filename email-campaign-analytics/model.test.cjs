const test = require("node:test");
const assert = require("node:assert/strict");
const { campaignRates, sampleCounts } = require("./model.js");

test("each stage uses the audience it measures", () => {
  assert.deepEqual(campaignRates(sampleCounts()), {
    delivered: 950,
    deliveryRate: 0.95,
    bounceRate: 0.05,
    replyRate: 0.08,
    positiveShare: 0.5,
    meetingConversion: 0.5,
    meetingYield: 0.02,
  });
});
test("zero counts and missing denominators are distinct", () => {
  const r = campaignRates({ attempted: 20, bounced: 0, replies: 0, positive: 0, meetings: 0 });
  assert.equal(r.replyRate, 0);
  assert.equal(r.positiveShare, null);
  assert.equal(r.meetingYield, 0);
  assert.equal(
    campaignRates({ attempted: 0, bounced: 0, replies: 0, positive: 0, meetings: 0 }).deliveryRate,
    null,
  );
});
test("nested counts must be possible", () => {
  for (const bad of [
    { bounced: 1001 },
    { replies: 951 },
    { positive: 77 },
    { meetings: 39 },
    { attempted: -1 },
    { meetings: 1.2 },
    { replies: NaN },
  ])
    assert.throws(() => campaignRates({ ...sampleCounts(), ...bad }));
});
