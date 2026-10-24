"use client";

import { useEffect } from "react";
import { ErrorPage } from "@/shared/components/error";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Critical global error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground flex items-center justify-center p-4">
        <ErrorPage
          title="System Service Interruption"
          subtitle="A critical application error occurred. You can attempt to reload the application using the button below."
          error={error}
          reset={reset}
          showBackButton={false}
        />
      </body>
    </html>
  );
}
