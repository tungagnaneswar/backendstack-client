import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products | Gnanadhan",
  description:
    "Explore AI-powered tools for students, schools, colleges, and businesses. Resume builders, placement dashboards, and more.",
};

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
