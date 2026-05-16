import type { Metadata } from "next";
import { NotFoundPage } from "@/shared/components/error/NotFoundPage";

export const metadata: Metadata = {
    title: "404 - Page Not Found",
    description:
        "The page you're looking for doesn't exist. Return to Gnanadhan and explore our AI-powered learning platform.",
    robots: {
        index: false,
        follow: false,
    },
};

export default function NotFound() {
    return <NotFoundPage />;
}
