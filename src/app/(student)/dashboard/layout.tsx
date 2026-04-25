import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard | Gnanadhan",
  description: "Your Gnanadhan dashboard — analytics, career success, students, and more.",
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return children;
}
