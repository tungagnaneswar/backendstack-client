import { Suspense } from "react";
import type { Metadata } from "next";
import { OnboardingFlow } from "@/features/onboarding/components/OnboardingFlow";

export const metadata: Metadata = {
  title: "Welcome",
  description:
    "Master Java, Kafka, PostgreSQL, Spring Boot, and System Design 2x faster with interactive labs and Myth AI.",
};

export default function OnboardingOrbPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#08090d]" />}>
      <OnboardingFlow />
    </Suspense>
  );
}
