"use client";

import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import type { PracticeTrack } from "@/features/practice/catalog";
import { Wordmark } from "./wordmark";
import { buttonVariants } from "@/shared/ui/button";
import { NavigationDrawer } from "./side-navigation";
import { Code2, ChevronRight, GraduationCap, FileText, LogOut, User, ChevronDown, LayoutDashboard, Sun, Moon, Mic, Compass } from "lucide-react";
import { useAuth } from "@/shared/context/AuthContext";
import { useTheme } from "@/shared/context/ThemeContext";

import type { LucideIcon } from "lucide-react";


interface NavLink {
  href?: string;
  label: string;
  icon?: LucideIcon;
  badge?: string;
  subLinks?: {
    href: string;
    label: string;
    icon?: LucideIcon;
    description?: string;
  }[];
}

const interviewSubLinks = [
  {
    href: "/interview-prep",
    label: "Interview Prep",
    icon: FileText,
    description: "Curated questions and answer bank for tech interviews",
  },
  {
    href: "/interview-prep/voice",
    label: "Voice AI Interview Prep",
    icon: Mic,
    description: "Interactive mock interviews with real-time voice feedback",
  },
];

function publicLinks(tracks: PracticeTrack[]): NavLink[] {
  return [
    { href: "/courses", label: "Courses", icon: GraduationCap },
    {
      label: "Practice",
      icon: Code2,
      subLinks: [
        { href: "/practice", label: "All problems" },
        ...tracks.map(track => ({ href: "/practice/" + track.slug, label: track.label })),
      ],
    },
    {
      label: "Interview Prep",
      icon: FileText,
      subLinks: interviewSubLinks,
    },
    { href: "/resources", label: "Resources", icon: Compass },
  ];
}

/** Theme toggle button — used in both desktop and mobile nav */
function ThemeToggleButton({ className = "" }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className={`inline-flex items-center justify-center h-9 w-9 rounded-lg hover:bg-primary/10 transition-colors text-muted-foreground hover:text-primary ${className}`}
    >
      {theme === "dark" ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
    </button>
  );
}

function subscribeScroll(onStoreChange: () => void) {
  window.addEventListener("scroll", onStoreChange, { passive: true });
  return () => window.removeEventListener("scroll", onStoreChange);
}

export function Navbar({ tracks = [] }: { tracks?: PracticeTrack[] }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isScrolled = useSyncExternalStore(
    subscribeScroll,
    () => window.scrollY > 12,
    () => false
  );

  const { isAuthenticated: isLoggedIn } = useAuth();
  const navLinks = publicLinks(tracks);
  if (isLoggedIn) navLinks.unshift({ href: "/dashboard", label: "Dashboard", icon: LayoutDashboard });

  return (
    <header
      data-slot="navbar-header"
      className={
        isHome
          ? "fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-3.5 pointer-events-none"
          : "fixed inset-x-0 top-0 z-50 border-b bg-card/95 backdrop-blur-md"
      }
    >
      <nav
        aria-label="Main"
        className={
          isHome
            ? `pointer-events-auto mx-auto max-w-6xl rounded-2xl px-3 sm:px-5 transition-all duration-300 backdrop-blur-xl backdrop-saturate-150 ${
                isScrolled
                  ? "bg-white/80 dark:bg-[#1c1c1c]/82 border border-border/80 ring-1 ring-black/[0.05] dark:ring-white/[0.08] shadow-[0_16px_40px_rgba(8,32,42,0.14),inset_0_1px_0_rgba(255,255,255,0.85)] dark:shadow-[0_16px_44px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.14)]"
                  : "bg-white/60 dark:bg-[#1c1c1c]/60 border border-white/65 dark:border-white/12 ring-1 ring-black/[0.04] dark:ring-white/[0.06] shadow-[0_10px_32px_rgba(8,32,42,0.08),inset_0_1px_0_rgba(255,255,255,0.75)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)]"
              }`
            : "mx-auto max-w-6xl px-2 sm:px-6"
        }
      >
        <div className={isHome ? "flex items-center justify-between h-13 sm:h-14" : "flex items-center justify-between h-14 lg:h-16"}>
          <div className="flex items-center gap-1 sm:gap-2">
            <NavigationDrawer key={pathname} tracks={tracks} className="lg:hidden" />
            <Link href="/" className="flex items-center" aria-label="BackendStack home">
              <Wordmark />
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isChildActive = link.subLinks
                ? link.subLinks.some((sub) => (pathname === sub.href || pathname.startsWith(sub.href + "/")))
                : false;
              const isActive = link.href ? (pathname === link.href || pathname.startsWith(link.href + "/")) : isChildActive;
              const Icon = link.icon;
              const badge = link.badge;

              if (link.subLinks) {
                return (
                  <div key={link.label} className="relative group">
                    <button
                      className={`px-2.5 py-2 text-sm font-medium rounded-lg transition-all duration-200 flex items-center gap-1.5 ${
                        isActive
                          ? "text-primary bg-primary/10"
                          : "text-foreground/70 hover:text-primary hover:bg-primary/10"
                      }`}
                    >
                      {Icon && <Icon className="w-4 h-4" />}
                      {link.label}
                      <ChevronDown className="w-3.5 h-3.5 ml-0.5 group-hover:rotate-180 transition-transform duration-200" />
                    </button>

                    <div className="absolute top-full left-0 pt-2 w-60 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-200 translate-y-2 group-hover:translate-y-0">
                      <div className="bg-popover/95 backdrop-blur-xl rounded-2xl border border-border shadow-xl shadow-primary/20 p-2 overflow-hidden">
                        {link.subLinks.map((sub) => {
                          const SubIcon = sub.icon;
                          const isSubActive = pathname === sub.href;
                          return (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              className={`flex items-start gap-3 p-2.5 rounded-xl transition-colors ${
                                isSubActive
                                  ? "bg-primary/15 text-primary"
                                  : "hover:bg-primary/10 text-foreground"
                              }`}
                            >
                              {SubIcon && (
                                <div
                                  className={`mt-0.5 p-1.5 rounded-lg shrink-0 ${
                                    isSubActive
                                      ? "bg-primary text-primary-foreground"
                                      : "bg-primary/15 text-primary"
                                  }`}
                                >
                                  <SubIcon className="w-4 h-4" />
                                </div>
                              )}
                              <div>
                                <div
                                  className={`text-[14px] font-semibold leading-snug ${
                                    isSubActive ? "text-primary" : "text-foreground"
                                  }`}
                                >
                                  {sub.label}
                                </div>
                                {sub.description && (
                                  <div className="text-[12px] text-muted-foreground mt-0.5 leading-snug">
                                    {sub.description}
                                  </div>
                                )}
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href!}
                  aria-current={isActive ? "page" : undefined}
                  className={`px-2.5 py-2 text-sm font-medium rounded-lg transition-all duration-200 flex items-center gap-1.5 ${isActive
                    ? "text-primary bg-primary/10"
                    : "text-foreground/70 hover:text-primary hover:bg-primary/10"
                    }`}
                >
                  {Icon && <Icon className="w-4 h-4" />}
                  {link.label}
                  {badge && (
                    <span className="ml-1 px-1.5 py-0.5 text-[10px] font-black uppercase tracking-wider rounded-full bg-gradient-to-r from-amber-400 to-orange-400 text-white leading-none">
                      {badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          <AccountActions key={pathname} />
        </div>
      </nav>
    </header>
  );
}

export function AccountActions() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { user, isAuthenticated: isLoggedIn, logout } = useAuth();

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") setDropdownOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  const handleLogout = async () => {
    setDropdownOpen(false);
    logout();
  };

  // Get initials for avatar
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="flex shrink-0 items-center gap-0.5 sm:gap-2">

      {/* Theme Toggle */}
      <ThemeToggleButton />

      {isLoggedIn ? (
        /* Logged-in: User avatar dropdown */
        <div className="relative" ref={dropdownRef}>
          <button
            aria-label="Account menu" aria-expanded={dropdownOpen}
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2.5 px-2 py-1.5 rounded-xl hover:bg-primary/10 transition-all group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-600 to-emerald-600 flex items-center justify-center shadow-md shadow-primary/25">
              <span className="text-white font-bold text-[13px]">
                {user && getInitials(user.name || user.email)}
              </span>
            </div>
            <div className="text-left hidden xl:block">
              <p className="max-w-32 truncate text-[13px] font-bold text-foreground leading-tight">
                {user?.name}
              </p>
              <p className="text-[11px] text-muted-foreground font-medium leading-tight">
                {user?.role === "superadmin" ? "Superadmin" : user?.role === "admin" ? "Admin" : "Learner"}
              </p>
            </div>
            <ChevronDown className={`w-3.5 h-3.5 text-muted-foreground transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`} />
          </button>

          {/* Dropdown */}
          <AnimatePresence>
            {dropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-full mt-2 w-64 bg-popover rounded-2xl border border-border shadow-2xl shadow-primary/25 overflow-hidden"
              >
                {/* User info header */}
                <div className="p-4 border-b border-border bg-primary/5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-600 to-emerald-600 flex items-center justify-center shadow-md shadow-primary/25">
                      <span className="text-white font-bold text-sm">
                        {user && getInitials(user.name || user.email)}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p className="text-[14px] font-bold text-foreground truncate">
                        {user?.name}
                      </p>
                      <p className="text-[12px] text-muted-foreground truncate">
                        {user?.email}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="p-2">
                  {(user?.role === "admin" || user?.role === "superadmin") && (
                    <Link href={user.role === "superadmin" ? "/superadmin" : "/admin"}
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-primary/10">
                      <LayoutDashboard size={16} />{user.role === "superadmin" ? "Superadmin" : "Admin"} console
                    </Link>
                  )}
                  <Link
                    href="/profile"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] font-medium text-foreground/70 hover:text-primary hover:bg-primary/10 transition-colors"
                  >
                    <User className="w-4 h-4" />
                    My Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] font-medium text-rose-500 hover:bg-rose-500/10 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ) : (
        /* Not logged in: Sign up + Login */
        <div className="flex items-center gap-2">
          <Link href="/register" className="hidden h-9 items-center rounded-lg px-4 text-sm font-medium text-foreground/70 hover:bg-muted hover:text-primary sm:inline-flex">
            Sign up
          </Link>
          <Link href="/login" className={buttonVariants({ className: "h-9 px-3 sm:px-5 text-[14px] font-medium rounded-xl" })}>
            Log in
            <ChevronRight className="w-3.5 h-3.5 ml-1" />
          </Link>
        </div>
      )}
    </div>
  );
}
