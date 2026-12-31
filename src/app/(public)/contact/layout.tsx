import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Ask about a lesson, report a problem or request details about a BackendStack plan.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
