const test = require("node:test");
const assert = require("node:assert/strict");
const { accountProgress } = require("../src/shared/lib/progress.ts");

test("account XP uses actual awards and streaks use consecutive local days", () => {
  const items = [1, 3, 3, 4].map((date, index) => ({
    at: new Date(2026, 4, date, 12).toISOString(), key: "java/" + index, xp: index ? 50 : 20,
  }));
  const progress = accountProgress(items, ["first"], new Date(2026, 4, 5, 12));
  assert.equal(progress.xp, 170);
  assert.equal(progress.streak, 2);
  assert.deepEqual(progress.badges, ["first"]);
  assert.deepEqual(progress.completedLessons, items.map(item => item.key));
  assert.equal(accountProgress(items, [], new Date(2026, 4, 6, 12)).streak, 0);
  assert.equal(accountProgress([], []).streak, 0);
});
