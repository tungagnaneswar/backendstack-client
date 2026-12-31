import type { Metadata } from "next";
import { Navbar } from "@/shared/components/layout/navbar";
import { Footer } from "@/shared/components/layout/footer";
import { NotFoundPage } from "@/shared/components/error/NotFoundPage";

export const metadata: Metadata = {
  title: "Page not found",
  description:
    "The page you're looking for doesn't exist. Return to BackendStack and explore our open Java & engineering platform.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1 flex items-center justify-center">
        <NotFoundPage />
      </main>
      <Footer />
    </div>
  );
}
