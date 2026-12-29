import "@fontsource-variable/dm-sans";
import "@fontsource-variable/fraunces/wght-italic.css";
import { OnboardingFlow } from "@/features/onboarding/components/OnboardingFlow";
import brand from "@/shared/components/layout/brand.module.css";

export const metadata = {
  title: "Set up your learning plan",
  robots: { index: false, follow: false },
};

export default function OnboardingPage() {
  return <div className={brand.brand}><OnboardingFlow /></div>;
}
