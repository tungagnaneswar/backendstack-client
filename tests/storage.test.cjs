const test = require("node:test");
const assert = require("node:assert/strict");
const { browserKeys, legacyKeys, readBrowserValue } = require("../src/shared/constants/storage.ts");

test("existing local data stays readable and new saves take precedence", () => {
  const values = new Map();
  const storage = { getItem: key => values.get(key) ?? null };
  for (const [key, legacy] of Object.entries(legacyKeys)) {
    assert.ok(key.startsWith("backendstack."));
    assert.equal(readBrowserValue(key, storage), null);
    values.set(legacy, "previous");
    assert.equal(readBrowserValue(key, storage), "previous");
    values.set(key, "[]");
    assert.equal(readBrowserValue(key, storage), "[]");
  }
  assert.equal(browserKeys.solved, "backendstack.practice.solved");
  assert.equal(readBrowserValue(browserKeys.solved, storage), null);
});
