import type { Permission, User } from "@/shared/context/AuthContext";
import { BookOpen, ChartColumn, CreditCard, Headset, LayoutDashboard, ScrollText, Users } from "lucide-react";

export function adminNavigation(user: User) {
  const owner = user.role === "superadmin";
  const allowed = (permission: Permission) => owner || (user.role === "admin" && user.permissions.includes(permission));
  return [
    { href: owner ? "/superadmin" : "/admin", label: "Overview", icon: LayoutDashboard, show: owner || user.role === "admin" },
    { href: "/users", label: owner ? "Users & permissions" : "Users", icon: Users, show: allowed("users") },
    { href: "/content", label: "Content library", icon: BookOpen, show: allowed("content") },
    { href: "/analytics", label: "Analytics", icon: ChartColumn, show: allowed("analytics") },
    { href: "/admin/billing", label: "Billing", icon: CreditCard, show: allowed("billing") },
    { href: "/admin/support", label: "Support", icon: Headset, show: allowed("support") },
    { href: "/superadmin/audit", label: "Audit log", icon: ScrollText, show: owner },
  ].filter(item => item.show);
}
