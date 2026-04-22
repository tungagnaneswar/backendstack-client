"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BarChart3,
  Briefcase,
  Settings,
  Bell,
  HelpCircle,
  LogOut,
  ChevronLeft,
  Search,
} from "lucide-react";
import { useState } from "react";

const mainNav = [
  { icon: LayoutDashboard, label: "Overview", href: "/dashboard" },
  { icon: Users, label: "Students", href: "/dashboard" },
  { icon: GraduationCap, label: "Placements", href: "/dashboard" },
  { icon: BarChart3, label: "Analytics", href: "/dashboard" },
  { icon: Briefcase, label: "Recruiters", href: "/dashboard" },
];

const bottomNav = [
  { icon: Bell, label: "Notifications", href: "/dashboard" },
  { icon: Settings, label: "Settings", href: "/dashboard" },
  { icon: HelpCircle, label: "Help", href: "/dashboard" },
];

export function DashboardSidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "h-screen sticky top-0 flex flex-col bg-neutral-950 text-white transition-all duration-300 border-r border-neutral-800",
        collapsed ? "w-[68px]" : "w-[260px]"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 h-16 border-b border-neutral-800/80">
        <Link href="/" className="flex items-center gap-2.5 overflow-hidden">
          <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center flex-shrink-0">
            <span className="text-neutral-900 font-bold text-sm">G</span>
          </div>
          {!collapsed && (
            <span className="font-semibold text-[15px] tracking-tight whitespace-nowrap">
              Gnanadhan
            </span>
          )}
        </Link>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-7 h-7 rounded-md flex items-center justify-center hover:bg-neutral-800 transition-colors"
        >
          <ChevronLeft
            className={cn(
              "w-4 h-4 text-neutral-400 transition-transform",
              collapsed && "rotate-180"
            )}
          />
        </button>
      </div>

      {/* Search */}
      {!collapsed && (
        <div className="px-3 py-3">
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-500 text-[13px]">
            <Search className="w-3.5 h-3.5" />
            <span>Search...</span>
            <span className="ml-auto text-[11px] bg-neutral-800 px-1.5 py-0.5 rounded text-neutral-400">
              ⌘K
            </span>
          </div>
        </div>
      )}

      {/* Main Nav */}
      <nav className="flex-1 px-2 py-2 space-y-0.5 overflow-y-auto">
        {mainNav.map((item, i) => (
          <Link
            key={item.label}
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg text-[14px] font-medium transition-colors",
              i === 0
                ? "bg-neutral-800/80 text-white"
                : "text-neutral-400 hover:text-white hover:bg-neutral-800/50"
            )}
          >
            <item.icon className="w-[18px] h-[18px] flex-shrink-0" />
            {!collapsed && <span>{item.label}</span>}
          </Link>
        ))}
      </nav>

      {/* Bottom Nav */}
      <div className="px-2 py-3 border-t border-neutral-800/80 space-y-0.5">
        {bottomNav.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-[13px] font-medium text-neutral-500 hover:text-white hover:bg-neutral-800/50 transition-colors"
          >
            <item.icon className="w-[18px] h-[18px] flex-shrink-0" />
            {!collapsed && <span>{item.label}</span>}
          </Link>
        ))}
      </div>

      {/* User */}
      <div className="px-2 pb-3">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-neutral-800/50 transition-colors cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center flex-shrink-0">
            <span className="text-[12px] font-bold text-white">A</span>
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-medium text-white truncate">
                Admin User
              </p>
              <p className="text-[11px] text-neutral-500 truncate">
                admin@college.edu
              </p>
            </div>
          )}
          {!collapsed && (
            <LogOut className="w-4 h-4 text-neutral-500 flex-shrink-0" />
          )}
        </div>
      </div>
    </aside>
  );
}
