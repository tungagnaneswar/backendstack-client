import { HomePage } from "@/features/home/pages/HomePage";
import { CatalogNavbar } from "@/shared/components/layout/catalog-navbar";
import { Footer } from "@/shared/components/layout/footer";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <CatalogNavbar />
      <main className="flex-1">
        <HomePage />
      </main>
      <Footer />
    </>
  );
}
