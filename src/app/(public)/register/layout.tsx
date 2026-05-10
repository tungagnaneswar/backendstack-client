import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Register | Gnanadhan",
  description: "Create your Gnanadhan account.",
};

/**
 * Auth pages (login/register) use their own full-screen split layout
 * with an integrated brand panel, so the global Navbar and Footer
 * are hidden to avoid visual duplication.
 */
export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <style>{`
        [data-slot="navbar-header"] { display: none !important; }
        footer { display: none !important; }
      `}</style>
      {children}
    </>
  );
}
