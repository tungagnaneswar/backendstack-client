import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about our free lessons on Java, SQL and backend system design.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
