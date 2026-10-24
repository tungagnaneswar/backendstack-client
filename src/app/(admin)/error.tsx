"use client";

import { useEffect } from "react";
import { ErrorPage } from "@/shared/components/error";

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Admin panel error:", error);
  }, [error]);

  return (
    <ErrorPage
      title="Admin Panel Error"
      subtitle="An unexpected issue occurred within the administration portal. Please try again or return to the dashboard."
      error={error}
      reset={reset}
      showBackButton={true}
    />
  );
}
