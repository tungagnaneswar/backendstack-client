"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useAuth } from "@/shared/context/AuthContext";

// Keep account recovery, support and legal pages accessible during setup.
const setupExempt = /^\/(onboarding|login|register|verify-email|forgot-password|reset-password|terms|privacy|cookies|security|contact)(\/|$)/;

export function LearnerSetupGate({ children }: { children: ReactNode }) {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const required = !isLoading && user?.role === "user" &&
    !user.onboardingCompleted && !setupExempt.test(pathname);

  useEffect(() => {
    if (required) router.replace("/onboarding");
  }, [required, router]);

  if (required) return <main className="p-8" role="status">Opening setup…</main>;
  return children;
}
