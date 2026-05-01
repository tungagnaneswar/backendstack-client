import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers | Gnanadhan",
  description:
    "Join Gnanadhan and help build the future of education globally. Explore open positions.",
};

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  return children;
}
