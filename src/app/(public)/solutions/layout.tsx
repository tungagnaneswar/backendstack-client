import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Solutions | Gnanadhan",
  description:
    "Discover how Gnanadhan solves real problems for campuses, schools, students, and businesses at scale.",
};

export default function SolutionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
