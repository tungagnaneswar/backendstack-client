import { redirect } from "next/navigation";

export default function OnboardingRootPage() {
  redirect("/onboarding/steps/orb?step=stage");
}
