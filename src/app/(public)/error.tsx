"use client";

import { useEffect } from "react";
import { UnderDevelopmentPage } from "@/shared/components/error";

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
        <UnderDevelopmentPage
            featureName="Page Error"
            subtitle="Something went wrong while loading this page. Please try again or return to the home page."
            showBackButton={true}
        />
    );
}
