"use client";

import { useEffect } from "react";
import { UnderDevelopmentPage } from "@/shared/components/error";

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
        <UnderDevelopmentPage
            featureName="Feature Temporarily Unavailable"
            subtitle="We&apos;re experiencing technical difficulties. Our team has been notified and is working to resolve this issue. Please try again in a few moments."
            showBackButton={true}
        />
    );
}
