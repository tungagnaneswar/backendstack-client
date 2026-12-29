import "@fontsource-variable/dm-sans";
import "@fontsource-variable/fraunces/wght-italic.css";
import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { Wordmark } from "@/shared/components/layout/wordmark";
import brand from "@/shared/components/layout/brand.module.css";
import styles from "@/features/auth/auth.module.css";
import { ThemeButton } from "@/features/auth/Fields";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={brand.brand}>
      <div className={styles.shell}>
        <header>
          <Link href="/" aria-label="BackendStack home"><Wordmark /></Link>
          <ThemeButton />
        </header>
        <main>
          <aside className={styles.art} aria-hidden="true">
            <Image src="/images/java-desk.webp" width={1536} height={1024} sizes="(max-width: 900px) 1px, 480px" alt="" />
            <p>Learn Java. Build <em>backends.</em></p>
          </aside>
          <div className={styles.panel}>
            <Suspense fallback={<p role="status">Loading your form…</p>}>{children}</Suspense>
          </div>
        </main>
        <footer>
          <Link href="/">Back to home</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </footer>
      </div>
    </div>
  );
}
