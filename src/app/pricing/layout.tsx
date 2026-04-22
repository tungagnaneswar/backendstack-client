import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing | Gnanadhan",
  description:
    "Simple, transparent pricing for every institution. Start free, scale as you grow.",
};

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
