function sampleCounts() {
  return { attempted: 1000, bounced: 50, replies: 76, positive: 38, meetings: 19 };
}
function campaignRates({ attempted, bounced, replies, positive, meetings }) {
  if (
    ![attempted, bounced, replies, positive, meetings].every(
      (n) => Number.isSafeInteger(n) && n >= 0,
    )
  )
    throw new Error("Enter whole, nonnegative counts in all five fields.");
  const delivered = attempted - bounced;
  if (delivered < 0) throw new Error("Bounces cannot exceed attempts.");
  if (replies > delivered) throw new Error("Replies cannot exceed delivered emails.");
  if (positive > replies) throw new Error("Positive replies cannot exceed all replies.");
  if (meetings > positive) throw new Error("Meetings cannot exceed positive replies.");
  const rate = (n, d) => (d ? n / d : null);
  return {
    delivered,
    deliveryRate: rate(delivered, attempted),
    bounceRate: rate(bounced, attempted),
    replyRate: rate(replies, delivered),
    positiveShare: rate(positive, replies),
    meetingConversion: rate(meetings, positive),
    meetingYield: rate(meetings, delivered),
  };
}

if (typeof module !== "undefined") module.exports = { campaignRates, sampleCounts };
