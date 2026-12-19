import { CatalogNavbar } from "@/shared/components/layout/catalog-navbar";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CatalogNavbar>
      <main>{children}</main>
    </CatalogNavbar>
  );
}
