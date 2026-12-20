import { AdminShell } from "@/features/admin/AdminShell";
import { ProtectedRoute } from "@/shared/components/auth/ProtectedRoute";

export const metadata = { robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <ProtectedRoute adminOnly><AdminShell>{children}</AdminShell></ProtectedRoute>;
}
