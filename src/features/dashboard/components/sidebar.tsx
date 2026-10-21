"use client";

import Link from "next/link";
import { cn } from "@/shared/lib/utils";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BarChart3,
  Settings,
  Bell,
  HelpCircle,
  LogOut,
  ChevronLeft,
  Search,
} from "lucide-react";
import { useState } from "react";

const mainNav = [
  { icon: LayoutDashboard, label: "My Learning", href: "/dashboard", color: "text-blue-400" },
  { icon: GraduationCap, label: "Explore Content", href: "/dashboard/explore", color: "text-violet-400" },
  { icon: HelpCircle, label: "Quizzes", href: "/quizzes", color: "text-emerald-400" },
];

const bottomNav = [
  { icon: Bell, label: "Notifications", href: "/dashboard" },
  { icon: Settings, label: "Settings", href: "/profile" },
];

export function DashboardSidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "h-screen sticky top-0 flex flex-col bg-sidebar text-sidebar-foreground transition-all duration-300 border-r border-sidebar-border shadow-xs",
        collapsed ? "w-[72px]" : "w-[260px]"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 h-16 border-b border-sidebar-border">
        <Link href="/" className="flex items-center gap-2.5 overflow-hidden group">
          <div className="w-8 h-8 rounded-xl bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 font-bold text-sm shadow-xs group-hover:scale-105 transition-transform">
            <span>G</span>
          </div>
          {!collapsed && (
            <span className="font-bold text-lg tracking-tight whitespace-nowrap text-sidebar-foreground">
              Gnana<span className="text-primary">dhan</span>
            </span>
          )}
        </Link>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-sidebar-accent transition-colors border border-sidebar-border"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <ChevronLeft
            className={cn(
              "w-4 h-4 text-muted-foreground transition-transform",
              collapsed && "rotate-180"
            )}
          />
        </button>
      </div>

      {/* Search */}
      {!collapsed && (
        <div className="px-3 py-4">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-sidebar-accent/50 border border-sidebar-border text-muted-foreground text-[13px] font-medium group focus-within:border-primary transition-all">
            <Search className="w-3.5 h-3.5 text-muted-foreground group-focus-within:text-primary" />
            <span className="flex-1">Quick search...</span>
            <span className="text-[10px] font-semibold bg-muted px-1.5 py-0.5 rounded text-muted-foreground">
              Ctrl+K
            </span>
          </div>
        </div>
      )}

      {/* Main Nav */}
      <nav className="flex-1 px-2.5 py-2 space-y-1 overflow-y-auto">
        {mainNav.map((item, i) => (
          <Link
            key={item.label}
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] font-medium transition-all group relative",
              i === 0
                ? "bg-primary text-primary-foreground shadow-xs font-semibold"
                : "text-sidebar-foreground/75 hover:text-sidebar-foreground hover:bg-sidebar-accent"
            )}
          >
            <item.icon className={cn("w-4.5 h-4.5 flex-shrink-0 transition-transform group-hover:scale-105", i === 0 ? "text-primary-foreground" : "text-primary")} />
            {!collapsed && <span>{item.label}</span>}
          </Link>
        ))}
      </nav>

      {/* Bottom Nav */}
      <div className="px-2.5 py-3 border-t border-sidebar-border space-y-1">
        {bottomNav.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="flex items-center gap-3 px-3 py-2 rounded-xl text-[13px] font-medium text-muted-foreground hover:text-sidebar-foreground hover:bg-sidebar-accent transition-all"
          >
            <item.icon className="w-4 h-4 flex-shrink-0" />
            {!collapsed && <span>{item.label}</span>}
          </Link>
        ))}
      </div>

      {/* User */}
      <div className="px-2.5 pb-4">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-sidebar-accent/50 border border-sidebar-border hover:bg-sidebar-accent transition-all cursor-pointer group">
          <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary border border-primary/20 flex items-center justify-center flex-shrink-0 font-bold text-xs">
            <span>U</span>
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-bold text-sidebar-foreground truncate leading-tight">
                Student
              </p>
              <p className="text-[11px] text-muted-foreground truncate mt-0.5">
                student@gnanadhan.in
              </p>
            </div>
          )}
          {!collapsed && (
            <LogOut className="w-4 h-4 text-muted-foreground group-hover:text-rose-500 transition-colors" />
          )}
        </div>
      </div>
    </aside>
  );
}
