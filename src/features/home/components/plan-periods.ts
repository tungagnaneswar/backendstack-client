import type { Plan } from "@/shared/api/catalog";

export function tier(plan: Plan) {
  const name = plan.name || plan.id;
  return plan.duration_days === 365 ? name.replace(/_yearly$/, "") : name;
}

export function periods(plans: Plan[]) {
  return {
    monthly: plans.filter(p => p.duration_days === 30),
    yearly: plans.filter(p => p.duration_days === 365),
    other: plans.filter(p => p.duration_days !== 30 && p.duration_days !== 365),
  };
}

// Use paise to avoid rounding the comparison before calculating the difference.
export function annualSavings(year: Plan, monthly: Plan[]) {
  const month = monthly.find(p => tier(p) === tier(year) && p.duration_days === 30);
  if (!month || year.duration_days !== 365) return 0;
  const difference = Math.round(Number(month.price_inr) * 100) * 12 - Math.round(Number(year.price_inr) * 100);
  return difference > 0 ? difference / 100 : 0;
}
