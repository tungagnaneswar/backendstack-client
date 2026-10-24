"use client";

import { useEffect } from "react";
import { ErrorPage } from "@/shared/components/error";

export default function RootError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <ErrorPage
      title="Application Error"
      subtitle="We encountered an unexpected issue while loading this page. You can try refreshing or returning to the homepage."
      error={error}
      reset={reset}
      showBackButton={true}
    />
  );
}
