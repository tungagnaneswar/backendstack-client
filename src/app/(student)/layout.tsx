import { Navbar } from "@/shared/components/layout/navbar";
import { ProtectedRoute } from "@/shared/components/auth/ProtectedRoute";

export default function StudentLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <ProtectedRoute>
            <div className="min-h-screen flex flex-col">
                <Navbar />
                <main className="flex-1">
                    {children}
                </main>
            </div>
        </ProtectedRoute>
    );
}
