import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tech Jobs & Off-Campus Drives",
  description:
    "Explore example technology roles and find company career portals.",
};

export default function JobsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
