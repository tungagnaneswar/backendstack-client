"use client";

import Link from "next/link";
import { cn } from "@/shared/lib/utils";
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
  { icon: LayoutDashboard, label: "My Learning", href: "/dashboard", color: "text-blue-400" },
  { icon: GraduationCap, label: "Explore Content", href: "/dashboard/explore", color: "text-violet-400" },
  { icon: Briefcase, label: "Resume Builder", href: "/resume-builder", color: "text-amber-400" },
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
        "h-screen sticky top-0 flex flex-col bg-indigo-950 text-white transition-all duration-300 border-r border-indigo-900/50 shadow-2xl shadow-indigo-950/20",
        collapsed ? "w-[80px]" : "w-[280px]"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 h-20 border-b border-indigo-900/50">
        <Link href="/" className="flex items-center gap-3 overflow-hidden group">
          <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center flex-shrink-0 shadow-lg shadow-white/10 group-hover:scale-105 transition-transform">
            <span className="text-indigo-900 font-black text-lg">G</span>
          </div>
          {!collapsed && (
            <span className="font-black text-lg tracking-tight whitespace-nowrap bg-gradient-to-r from-white to-indigo-300 bg-clip-text text-transparent">
              Gnanadhan
            </span>
          )}
        </Link>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-8 h-8 rounded-xl flex items-center justify-center hover:bg-white/10 transition-colors border border-white/5"
        >
          <ChevronLeft
            className={cn(
              "w-4.5 h-4.5 text-indigo-300 transition-transform",
              collapsed && "rotate-180"
            )}
          />
        </button>
      </div>

      {/* Search */}
      {!collapsed && (
        <div className="px-4 py-5">
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white/5 border border-white/10 text-indigo-300/50 text-[14px] font-medium group focus-within:bg-white/10 focus-within:border-indigo-500/50 transition-all">
            <Search className="w-4 h-4 group-focus-within:text-indigo-300" />
            <span className="flex-1">Quick search...</span>
            <span className="text-[10px] font-black bg-white/10 px-2 py-0.5 rounded-lg text-indigo-300">
              âŒ˜K
            </span>
          </div>
        </div>
      )}

      {/* Main Nav */}
      <nav className="flex-1 px-3 py-2 space-y-1.5 overflow-y-auto custom-scrollbar">
        {mainNav.map((item, i) => (
          <Link
            key={item.label}
            href={item.href}
            className={cn(
              "flex items-center gap-4 px-4 py-3.5 rounded-2xl text-[15px] font-bold transition-all group relative",
              i === 0
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20"
                : "text-indigo-200/60 hover:text-white hover:bg-white/5"
            )}
          >
            <item.icon className={cn("w-5 h-5 flex-shrink-0 transition-transform group-hover:scale-110", i === 0 ? "text-white" : item.color)} />
            {!collapsed && <span>{item.label}</span>}
            {i === 0 && !collapsed && (
              <div className="absolute right-4 w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            )}
          </Link>
        ))}
      </nav>

      {/* Bottom Nav */}
      <div className="px-3 py-4 border-t border-indigo-900/50 space-y-1.5">
        {bottomNav.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="flex items-center gap-4 px-4 py-3 rounded-2xl text-[14px] font-bold text-indigo-300/40 hover:text-white hover:bg-white/5 transition-all group"
          >
            <item.icon className="w-5 h-5 flex-shrink-0 group-hover:scale-110 transition-transform" />
            {!collapsed && <span>{item.label}</span>}
          </Link>
        ))}
      </div>

      {/* User */}
      <div className="px-3 pb-6">
        <div className="flex items-center gap-4 px-4 py-3.5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all cursor-pointer group">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
            <span className="text-[14px] font-black text-white uppercase">
              A
            </span>
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-[14px] font-black text-white truncate leading-tight">
                Student User
              </p>
              <p className="text-[11px] font-bold text-indigo-300/40 truncate mt-0.5">
                student@college.edu
              </p>
            </div>
          )}
          {!collapsed && (
            <LogOut className="w-4.5 h-4.5 text-indigo-300/30 group-hover:text-rose-400 transition-colors" />
          )}
        </div>
      </div>
    </aside>
  );
}
