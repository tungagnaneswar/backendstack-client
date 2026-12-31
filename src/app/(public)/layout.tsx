import { CatalogNavbar } from "@/shared/components/layout/catalog-navbar";
import { Footer } from "@/shared/components/layout/footer";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CatalogNavbar>
      <div className="flex min-h-screen flex-col">
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </CatalogNavbar>
  );
}
