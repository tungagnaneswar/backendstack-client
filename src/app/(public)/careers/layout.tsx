import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tech Jobs & Off-Campus Drives | Gnanadhan",
  description:
    "Curated tech jobs, internships, and off-campus drives gathered from LinkedIn, Twitter/X, and verified company career portals for students and developers.",
};

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  return children;
}
