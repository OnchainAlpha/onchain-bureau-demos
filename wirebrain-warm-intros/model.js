"use strict";

// Each teammate's conversation with the same fictional person.
function sampleThreads() {
  return [
    { name: "Maya", inbound: 4, outbound: 3, theyOpened: true, days: 4 },
    { name: "Theo", inbound: 20, outbound: 18, theyOpened: true, days: 52 },
    { name: "Jules", inbound: 0, outbound: 12, theyOpened: false, days: 1 },
  ];
}

function rankIntroductions(threads) {
  if (!Array.isArray(threads)) throw new TypeError("Expected an array of threads");

  const ranked = Array.from(threads, (thread, index) => {
    const { name, inbound, outbound, theyOpened, days } = thread ?? {};
    if (typeof name !== "string" || !name.trim()) {
      throw new TypeError(`Thread ${index} needs a name`);
    }
    if (typeof theyOpened !== "boolean") {
      throw new TypeError(`Thread ${index} needs a boolean theyOpened`);
    }
    for (const [field, value] of Object.entries({ inbound, outbound, days })) {
      if (!Number.isSafeInteger(value) || value < 0) {
        throw new TypeError(`Thread ${index} needs a nonnegative integer for ${field}`);
      }
    }

    // Illustrative five-point scale. Only two-way exchanges can qualify.
    const eligible = inbound > 0 && outbound > 0;
    const reciprocity = eligible ? (theyOpened ? 2.5 : 1.5) : 0;
    const volume = Math.min(5, Math.ceil((inbound + outbound) / 3)) / 2;
    const decay = days <= 5 ? 1 : days <= 30 ? 0.75 : days <= 60 ? 0.5 : 0.25;
    const score = eligible ? (reciprocity + volume) * decay : 0;
    return {
      name,
      inbound,
      outbound,
      theyOpened,
      days,
      reciprocity,
      volume,
      decay,
      score,
      eligible,
    };
  });

  // Eligible scores are always positive. Stable sort preserves input order on ties.
  return ranked.sort((a, b) => b.score - a.score || a.days - b.days);
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { sampleThreads, rankIntroductions };
}
