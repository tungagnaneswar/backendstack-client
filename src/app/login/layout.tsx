import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login | Gnanadhan",
  description: "Sign in to your Gnanadhan account to access your dashboard.",
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
