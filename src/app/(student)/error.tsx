"use client";

import { useEffect } from "react";
import { UnderDevelopmentPage } from "@/shared/components/error";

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
        <UnderDevelopmentPage
            featureName="Student Portal Error"
            subtitle="An error occurred while accessing your student portal. Please try again or contact support."
            showBackButton={true}
        />
    );
}
