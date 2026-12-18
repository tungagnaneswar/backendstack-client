"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Button, buttonVariants } from "@/shared/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/shared/ui/sheet";
import { Menu, ChevronRight, GraduationCap, FileText, LogOut, User, ChevronDown, X, Newspaper, LayoutDashboard, Sun, Moon, Mic, Compass } from "lucide-react";
import { useAuth } from "@/shared/context/AuthContext";
import { useTheme } from "@/shared/context/ThemeContext";

import type { LucideIcon } from "lucide-react";

interface NavUser {
  id: number;
  name: string;
  email: string;
}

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
    description: "Interactive mock interviews with real-time Myth AI voice feedback",
  },
];

const publicNavLinks: NavLink[] = [
  { href: "/courses", label: "Courses", icon: GraduationCap },
  {
    label: "Interview Prep",
    icon: FileText,
    subLinks: interviewSubLinks,
  },
  { href: "/articles", label: "Articles", icon: Newspaper },
  { href: "/resources", label: "Resources", icon: Compass },
];

const authNavLinks: NavLink[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/courses", label: "Courses", icon: GraduationCap },
  {
    label: "Interview Prep",
    icon: FileText,
    subLinks: interviewSubLinks,
  },
  { href: "/articles", label: "Articles", icon: Newspaper },
  { href: "/resources", label: "Resources", icon: Compass },
];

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

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { user, isAuthenticated: isLoggedIn, logout } = useAuth();
  const navLinks = isLoggedIn ? authNavLinks : publicNavLinks;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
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
    <header
      data-slot="navbar-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
        ? "bg-background/85 backdrop-blur-xl border-b border-border shadow-[0_1px_3px_rgba(13,118,110,0.12)] dark:shadow-[0_1px_3px_rgba(20,184,166,0.22)]"
        : "bg-transparent"
        }`}
    >
      <nav className="container-page">
        <div className="flex items-center justify-between h-16 lg:h-[72px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm shadow-sm group-hover:scale-105 transition-transform duration-200">
              <span>G</span>
            </div>
            <span className="font-bold text-[20px] tracking-tight text-foreground">
              Gnana<span className="text-primary">dhan</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isChildActive = link.subLinks
                ? link.subLinks.some((sub) => pathname === sub.href)
                : false;
              const isActive = link.href ? pathname === link.href : isChildActive;
              const Icon = link.icon;
              const badge = link.badge;

              if (link.subLinks) {
                return (
                  <div key={link.label} className="relative group">
                    <button
                      className={`px-3.5 py-2 text-[15px] font-medium rounded-lg transition-all duration-200 flex items-center gap-1.5 ${
                        isActive
                          ? "text-primary bg-primary/10"
                          : "text-foreground/70 hover:text-primary hover:bg-primary/10"
                      }`}
                    >
                      {Icon && <Icon className="w-4 h-4" />}
                      {link.label}
                      <ChevronDown className="w-3.5 h-3.5 ml-0.5 group-hover:rotate-180 transition-transform duration-200" />
                    </button>

                    <div className="absolute top-full left-0 mt-1 w-72 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-2 group-hover:translate-y-0">
                      <div className="bg-popover rounded-2xl border border-border shadow-xl shadow-primary/20 p-2 overflow-hidden">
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
                  className={`px-3.5 py-2 text-[15px] font-medium rounded-lg transition-all duration-200 flex items-center gap-1.5 ${isActive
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

          {/* Desktop CTA / User Menu */}
          <div className="hidden lg:flex items-center gap-2">

            {/* Theme Toggle */}
            <ThemeToggleButton />

            {isLoggedIn ? (
              /* Logged-in: User avatar dropdown */
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2.5 px-2 py-1.5 rounded-xl hover:bg-primary/10 transition-all group"
                >
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-600 to-emerald-600 flex items-center justify-center shadow-md shadow-primary/25">
                    <span className="text-white font-bold text-[13px]">
                      {user && getInitials(user.name)}
                    </span>
                  </div>
                  <div className="text-left hidden xl:block">
                    <p className="text-[13px] font-bold text-foreground leading-tight">
                      {user?.name}
                    </p>
                    <p className="text-[11px] text-muted-foreground font-medium leading-tight">
                      Student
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
                              {user && getInitials(user.name)}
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
                <Link href="/register" className={buttonVariants({ variant: "ghost", className: "text-[14px] font-medium text-foreground/70 hover:text-primary h-9 px-4 bg-transparent" })}>
                  Sign up
                </Link>
                <Link href="/login" className={buttonVariants({ className: "h-9 px-5 text-[14px] font-medium rounded-xl" })}>
                  Login
                  <ChevronRight className="w-3.5 h-3.5 ml-1" />
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger className="lg:hidden inline-flex items-center justify-center h-9 w-9 rounded-lg hover:bg-primary/10 transition-colors">
              <Menu className="w-5 h-5 text-foreground/70" />
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-sm p-0 bg-background border-border">
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-4 border-b border-border">
                  <Link
                    href="/"
                    className="flex items-center gap-2.5"
                    onClick={() => setMobileOpen(false)}
                  >
                    <div className="w-8 h-8 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm shadow-sm">
                      <span>G</span>
                    </div>
                    <span className="font-bold text-[18px] tracking-tight text-foreground">
                      Gnana<span className="text-primary">dhan</span>
                    </span>
                  </Link>
                  <Button variant="ghost" size="icon" onClick={() => setMobileOpen(false)} className="h-8 w-8 text-muted-foreground hover:bg-primary/10 rounded-lg">
                    <X className="h-5 w-5" />
                    <span className="sr-only">Close menu</span>
                  </Button>
                </div>

                {/* Logged-in user info in mobile */}
                {isLoggedIn && (
                  <div className="p-4 border-b border-border bg-primary/5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm shadow-sm">
                        <span>
                          {user && getInitials(user.name)}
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
                )}

                <div className="flex-1 p-4 space-y-1 pt-2">
                  {navLinks.map((link) => {
                    const isActive = link.href ? pathname === link.href : false;
                    const Icon = link.icon;
                    const badge = link.badge;

                    if (link.subLinks) {
                      return (
                        <div key={link.label} className="space-y-1">
                          <div className="flex items-center px-4 py-3 text-[15px] font-medium text-muted-foreground">
                            {Icon && <Icon className="w-4.5 h-4.5 mr-2.5" />}
                            {link.label}
                          </div>
                          <div className="pl-6 space-y-1">
                            {link.subLinks.map((sub) => {
                              const SubIcon = sub.icon;
                              const isSubActive = pathname === sub.href;
                              return (
                                <Link
                                  key={sub.href}
                                  href={sub.href}
                                  onClick={() => setMobileOpen(false)}
                                  className={`flex items-center px-4 py-2.5 text-[14px] font-medium rounded-xl transition-colors ${isSubActive
                                    ? "text-primary bg-primary/10"
                                    : "text-foreground/70 hover:text-primary hover:bg-primary/10"
                                    }`}
                                >
                                  {SubIcon && <SubIcon className="w-4 h-4 mr-2" />}
                                  {sub.label}
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      );
                    }

                    return (
                      <Link
                        key={link.href}
                        href={link.href!}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between px-4 py-3 text-[15px] font-medium rounded-xl transition-colors ${isActive
                          ? "text-primary bg-primary/10"
                          : "text-foreground/80 hover:text-primary hover:bg-primary/10"
                          }`}
                      >
                        <span className="flex items-center gap-2.5">
                          {Icon && <Icon className="w-4.5 h-4.5" />}
                          {link.label}
                          {badge && (
                            <span className="px-1.5 py-0.5 text-[10px] font-black uppercase tracking-wider rounded-full bg-gradient-to-r from-amber-400 to-orange-400 text-white leading-none">
                              {badge}
                            </span>
                          )}
                        </span>
                        <ChevronRight className={`w-4 h-4 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
                      </Link>
                    );
                  })}
                </div>

                <div className="p-4 space-y-3 border-t border-border">
                  {/* Theme toggle in mobile */}
                  <div className="flex items-center justify-between px-1">
                    <span className="text-[14px] font-medium text-muted-foreground">Theme</span>
                    <ThemeToggleButton />
                  </div>
                  {isLoggedIn ? (
                    <>
                      <Link href="/profile" onClick={() => setMobileOpen(false)}>
                        <Button
                          variant="outline"
                          className="w-full h-11 rounded-xl text-[14px] font-medium border-primary/30 text-primary hover:bg-primary/10"
                        >
                          <User className="w-4 h-4 mr-2" />
                          My Profile
                        </Button>
                      </Link>
                      <Button
                        onClick={() => {
                          setMobileOpen(false);
                          handleLogout();
                        }}
                        variant="outline"
                        className="w-full h-11 rounded-xl text-[14px] font-medium border-rose-500/30 text-rose-500 hover:bg-rose-500/10"
                      >
                        <LogOut className="w-4 h-4 mr-2" />
                        Sign Out
                      </Button>
                    </>
                  ) : (
                    <>
                      <Link href="/register" onClick={() => setMobileOpen(false)} className={buttonVariants({ variant: "ghost", className: "w-full h-11 rounded-xl text-[14px] font-medium text-foreground/70 bg-transparent hover:bg-primary/10 border border-transparent" })}>
                        Sign up
                      </Link>
                      <Link href="/login" onClick={() => setMobileOpen(false)} className={buttonVariants({ className: "w-full h-11 rounded-xl text-[14px] font-medium" })}>
                        Login
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
