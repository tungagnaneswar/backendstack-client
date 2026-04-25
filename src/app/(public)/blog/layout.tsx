import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog | Gnanadhan",
  description:
    "Insights on education technology, AI in learning, placement trends, and building the future of education in India.",
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
