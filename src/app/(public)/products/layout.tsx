import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products | Gnanadhan",
  description:
    "Explore AI-powered tools for students, colleges, and businesses. Resume builders, career dashboards, and more.",
};

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
