import type { Collection, Permission, User } from "@/shared/context/AuthContext";
import { BookOpen, ChartColumn, CreditCard, Headset, LayoutDashboard, ScrollText, Users } from "lucide-react";

export const collectionNames: Record<Collection, string> = {
  resources: "Resources", courses: "Courses", lessons: "Lessons", problems: "Problems",
  articles: "Articles", jobs: "Jobs", interviews: "Interviews", quizzes: "Quizzes",
};

export function permittedCollections(user: User) {
  return (Object.keys(collectionNames) as Collection[]).filter(key => user.role === "superadmin" ||
    (user.role === "admin" && (user.permissions.includes("content") || user.permissions.includes(key))));
}

export function adminNavigation(user: User) {
  const owner = user.role === "superadmin";
  const allowed = (permission: Permission) => owner || (user.role === "admin" && user.permissions.includes(permission));
  return [
    { href: owner ? "/superadmin" : "/admin", label: "Overview", icon: LayoutDashboard, show: owner || user.role === "admin" },
    { href: "/users", label: owner ? "Users & permissions" : "Users", icon: Users, show: allowed("users") },
    { href: "/content", label: "Content library", icon: BookOpen, show: permittedCollections(user).length > 0 },
    { href: "/analytics", label: "Analytics", icon: ChartColumn, show: allowed("analytics") },
    { href: "/admin/billing", label: "Billing", icon: CreditCard, show: allowed("billing") },
    { href: "/admin/support", label: "Support", icon: Headset, show: allowed("support") },
    { href: "/superadmin/audit", label: "Audit log", icon: ScrollText, show: owner },
  ].filter(item => item.show);
}
