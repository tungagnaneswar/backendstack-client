"use client";

import { useEffect } from "react";
import { ErrorPage } from "@/shared/components/error";

export default function StudentError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Student portal error:", error);
  }, [error]);

  return (
    <ErrorPage
      title="Student Portal Error"
      subtitle="An unexpected issue occurred while accessing your student portal. Please try again or return to your dashboard."
      error={error}
      reset={reset}
      showBackButton={true}
    />
  );
}
