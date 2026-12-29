import "@fontsource-variable/dm-sans";
import "@fontsource-variable/fraunces/wght-italic.css";
import { HomePage } from "@/features/home/pages/HomePage";
import brand from "@/shared/components/layout/brand.module.css";
import styles from "@/features/home/pages/home.module.css";
import { CatalogNavbar } from "@/shared/components/layout/catalog-navbar";
import { Footer } from "@/shared/components/layout/footer";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <div className={[brand.brand, styles.home].join(" ")}>
      <CatalogNavbar />
      <main>
        <HomePage />
      </main>
      <Footer />
    </div>
  );
}
