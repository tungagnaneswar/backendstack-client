"use client";

import { useEffect } from "react";
import { UnderDevelopmentPage } from "@/shared/components/error";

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
        <UnderDevelopmentPage
            featureName="Admin Panel Error"
            subtitle="An error occurred in the admin panel. Please refresh the page or contact support if the problem persists."
            showBackButton={true}
        />
    );
}
