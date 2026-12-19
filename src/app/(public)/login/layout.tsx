import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login",
  description: "Sign in to your BackendStack account to access your dashboard.",
};

/**
 * Auth pages (login/register) use their own full-screen split layout
 * with an integrated brand panel, so the global Navbar
 * is hidden to avoid visual duplication.
 */
export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <style>{`
        [data-slot="navbar-header"] { display: none !important; }
      `}</style>
      {children}
    </>
  );
}
