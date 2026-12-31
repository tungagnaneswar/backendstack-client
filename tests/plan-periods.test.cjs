const { test } = require("node:test");
const assert = require("node:assert/strict");
const { periods, annualSavings, tier } = require("../src/features/home/components/plan-periods.ts");

const month = { id: "m", name: "basic", price_inr: "499.05", duration_days: 30 };
const year = { id: "y", name: "basic_yearly", price_inr: 4500.10, duration_days: 365 };
test("group by access length regardless of price ordering and preserve other terms", () => {
  const extra = { ...month, id: "q", duration_days: 90 };
  assert.deepEqual(periods([year, extra, month]), { monthly: [month], yearly: [year], other: [extra] });
  assert.equal(tier(year), "basic");
  assert.equal(annualSavings(year, [month]), 1488.5);
});
test("avoid invented discounts or mixing tiers", () => {
  assert.equal(annualSavings(year, []), 0);
  assert.equal(annualSavings(year, [{ ...month, name: "pro" }]), 0);
  assert.equal(annualSavings({ ...year, price_inr: 6600 }, [month]), 0);
  assert.equal(annualSavings(month, [month]), 0);
});
