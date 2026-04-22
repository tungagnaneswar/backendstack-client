import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Gnanadhan",
  description:
    "Learn about Gnanadhan's mission to transform education in India through AI-powered technology.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
