const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () => assert.equal(calculate("Open bird guide").choice, "Bird guide"));
test("ambiguous request", () => assert.equal(calculate("open guide").choice, null));
test("no partial word matches", () => assert.equal(calculate("Open rai").matches.length, 0));
test("reject other verbs", () => assert.equal(calculate("remove map").choice, null));
test("ignore case and whitespace", () => assert.equal(calculate("OPEN   MAP ").choice, "Park map"));
