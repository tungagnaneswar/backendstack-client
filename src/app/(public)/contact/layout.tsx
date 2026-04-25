import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Gnanadhan",
  description: "Get in touch with the Gnanadhan team. Book a demo, request a quote, or ask us anything.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
