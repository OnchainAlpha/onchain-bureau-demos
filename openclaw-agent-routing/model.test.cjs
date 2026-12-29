const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () =>
  assert.equal(calculate("Chat", "Studio", "Mira").target, "Project agent"));
test("disabled rule yields account match", () =>
  assert.equal(calculate("Chat", "Studio", "Mira", false).target, "Studio agent"));
test("different account uses channel", () =>
  assert.equal(calculate("Chat", "Events", "Mira").target, "Inbox agent"));
test("channel must match", () =>
  assert.equal(calculate("Forum", "Studio", "Mira").target, "General agent"));
