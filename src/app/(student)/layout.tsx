import { CatalogNavbar } from "@/shared/components/layout/catalog-navbar";
import { ProtectedRoute } from "@/shared/components/auth/ProtectedRoute";

export const metadata = { robots: { index: false, follow: false } };

export default function StudentLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <ProtectedRoute>
            <CatalogNavbar>
              <main>{children}</main>
            </CatalogNavbar>
        </ProtectedRoute>
    );
}
