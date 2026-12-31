import { getPlans } from "@/shared/api/catalog";
import { PricingSection } from "@/features/home/components/pricing";

export default async function PricingPage() {
  const plans = await getPlans().catch(() => null);
  return <PricingSection plans={plans} />;
}
