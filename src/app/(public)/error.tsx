"use client";

import { useEffect } from "react";
import { ErrorPage } from "@/shared/components/error";

export default function PublicError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Public page error:", error);
  }, [error]);

  return (
    <ErrorPage
      title="Page Loading Error"
      subtitle="Something went wrong while loading this page. Please try refreshing or return to the homepage."
      error={error}
      reset={reset}
      showBackButton={true}
    />
  );
}
