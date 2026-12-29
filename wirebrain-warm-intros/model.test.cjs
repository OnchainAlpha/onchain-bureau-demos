"use strict";

const { test } = require("node:test");
const assert = require("node:assert/strict");
const { rankIntroductions, sampleThreads } = require("./model.js");

function score(changes) {
  return rankIntroductions([{ ...sampleThreads()[0], ...changes }])[0];
}

test("a recent exchange outranks a longer conversation from last month", () => {
  const rows = rankIntroductions(sampleThreads());
  assert.deepEqual(
    rows.map(({ name, score, eligible }) => [name, score, eligible]),
    [
      ["Maya", 4, true],
      ["Theo", 2.5, true],
      ["Jules", 0, false],
    ],
  );
  assert.equal(score({ theyOpened: false }).reciprocity, 1.5);
  assert.equal(score({ theyOpened: true }).reciprocity, 2.5);
  assert.equal(score({ days: 181, theyOpened: false }).score, 0.75);
});

test("one-way and empty conversations stay ineligible regardless of volume", () => {
  for (const [inbound, outbound] of [
    [0, 100],
    [100, 0],
    [0, 0],
  ]) {
    const row = score({ inbound, outbound, days: 8 });
    assert.equal(row.eligible, false);
    assert.equal(row.score, 0);
    assert.equal(row.reciprocity, 0);
    assert.equal(row.volume, inbound + outbound ? 2.5 : 0);
    assert.equal(row.decay, 0.75);
  }
});

test("message counts and days cross the intended band boundaries", () => {
  assert.deepEqual(
    [0, 1, 3, 4, 9, 10, 12, 13, 30].map((inbound) => score({ inbound, outbound: 0 }).volume),
    [0, 0.5, 0.5, 1, 1.5, 2, 2, 2.5, 2.5],
  );
  assert.deepEqual(
    [0, 5, 6, 30, 31, 60, 61, 180].map((days) => score({ days }).decay),
    [1, 1, 0.75, 0.75, 0.5, 0.5, 0.25, 0.25],
  );
});

test("equal scores favor recency then input order, without mutating threads", () => {
  const base = sampleThreads()[0];
  const threads = Object.freeze([
    Object.freeze({ ...base, name: "A", days: 5 }),
    Object.freeze({ ...base, name: "C", days: 2 }),
    Object.freeze({ ...base, name: "B", days: 2 }),
  ]);
  const rows = rankIntroductions(threads);
  assert.deepEqual(
    rows.map((row) => row.name),
    ["C", "B", "A"],
  );
  assert.notEqual(rows[0], threads[1]);
  assert.deepEqual(rankIntroductions([]), []);
});

test("invalid or missing fields are rejected before ranking", () => {
  for (const bad of [null, {}, [null], Array(1)]) {
    assert.throws(() => rankIntroductions(bad), TypeError);
  }
  for (const field of Object.keys(sampleThreads()[0])) {
    assert.throws(() => score({ [field]: undefined }), new RegExp(field));
  }
  assert.throws(() => score({ name: "  " }), /name/);
  assert.throws(() => score({ theyOpened: "false" }), /theyOpened/);
  for (const field of ["inbound", "outbound", "days"]) {
    for (const value of [-1, 1.5, NaN, Infinity, "3", Number.MAX_SAFE_INTEGER + 1]) {
      assert.throws(() => score({ [field]: value }), new RegExp(field));
    }
  }
});
