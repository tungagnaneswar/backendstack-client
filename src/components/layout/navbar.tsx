"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, ChevronRight, BookOpen, GraduationCap, Bot, FileText, Brain, LogOut, User, ChevronDown, Zap, X } from "lucide-react";
import { logoutAction } from "@/apiService/authApi";

import type { LucideIcon } from "lucide-react";

interface NavUser {
  id: number;
  name: string;
  email: string;
}

interface NavLink {
  href: string;
  label: string;
  icon?: LucideIcon;
  badge?: string;
}

const publicNavLinks: NavLink[] = [
  { href: "/courses", label: "Courses" },
  { href: "/hire-talent", label: "Hire Talent" },
  { href: "/interview-prep", label: "Interview Prep" },
  { href: "/blogs", label: "Blogs"},
];

const authNavLinks: NavLink[] = [
  { href: "/dashboard", label: "Dashboard", icon: Zap, badge: "New" },
  { href: "/courses", label: "Courses", icon: BookOpen },
  { href: "/my-courses", label: "My Courses", icon: GraduationCap },
  { href: "/ai-assistant", label: "AI Assistant", icon: Bot },
  { href: "/resume-builder", label: "Resume Builder", icon: FileText },
];

export function Navbar({ user }: { user?: NavUser | null }) {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isLoggedIn = !!user;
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
    await logoutAction();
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
    <motion.header
      data-slot="navbar-header"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
        ? "bg-white/80 backdrop-blur-xl border-b border-indigo-100/60 shadow-[0_1px_3px_rgba(79,70,229,0.06)]"
        : "bg-transparent"
        }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-[72px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center group-hover:scale-105 transition-transform duration-200 shadow-md shadow-indigo-500/20">
              <span className="text-white font-bold text-sm">G</span>
            </div>
            <span className="font-semibold text-[20px] tracking-tight bg-gradient-to-r from-indigo-700 to-violet-700 bg-clip-text text-transparent">
              Gnanadhan
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              const Icon = link.icon;
              const badge = link.badge;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-2 text-[18px] font-medium rounded-lg transition-all duration-200 flex items-center gap-1.5 ${isActive
                    ? "text-indigo-700 bg-indigo-50"
                    : "text-slate-600 hover:text-indigo-700 hover:bg-indigo-50/70"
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
          <div className="hidden lg:flex items-center gap-3">
            {isLoggedIn ? (
              /* Logged-in: User avatar dropdown */
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2.5 px-2 py-1.5 rounded-xl hover:bg-indigo-50/70 transition-all group"
                >
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center shadow-md shadow-indigo-500/20">
                    <span className="text-white font-bold text-[13px]">
                      {getInitials(user.name)}
                    </span>
                  </div>
                  <div className="text-left hidden xl:block">
                    <p className="text-[13px] font-bold text-slate-800 leading-tight">
                      {user.name}
                    </p>
                    <p className="text-[11px] text-slate-400 font-medium leading-tight">
                      Student
                    </p>
                  </div>
                  <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`} />
                </button>

                {/* Dropdown */}
                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full mt-2 w-64 bg-white rounded-2xl border border-slate-200/80 shadow-2xl shadow-slate-200/40 overflow-hidden"
                    >
                      {/* User info header */}
                      <div className="p-4 border-b border-slate-100 bg-gradient-to-br from-indigo-50/50 to-violet-50/30">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center shadow-md shadow-indigo-500/20">
                            <span className="text-white font-bold text-sm">
                              {getInitials(user.name)}
                            </span>
                          </div>
                          <div className="min-w-0">
                            <p className="text-[14px] font-bold text-slate-800 truncate">
                              {user.name}
                            </p>
                            <p className="text-[12px] text-slate-400 truncate">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="p-2">
                        <Link
                          href="/profile"
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] font-medium text-slate-600 hover:text-indigo-700 hover:bg-indigo-50 transition-colors"
                        >
                          <User className="w-4 h-4" />
                          My Profile
                        </Link>
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] font-medium text-rose-600 hover:bg-rose-50 transition-colors"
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
              <>
                <Link href="/register">
                  <Button
                    variant="ghost"
                    className="text-[16px] font-medium text-slate-600 hover:text-indigo-700 h-9 px-4 bg-transparent"
                  >
                    Sign up
                  </Button>
                </Link>
                <Link href="/login">
                  <Button className="h-9 px-5 text-[16px] font-medium rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white shadow-md shadow-indigo-500/20">
                    Login
                    <ChevronRight className="w-3.5 h-3.5 ml-1" />
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger className="lg:hidden inline-flex items-center justify-center h-9 w-9 rounded-lg hover:bg-indigo-50/70 transition-colors">
              <Menu className="w-5 h-5 text-slate-700" />
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-sm p-0">
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-4 border-b border-indigo-100">
                  <Link
                    href="/"
                    className="flex items-center gap-2.5"
                    onClick={() => setMobileOpen(false)}
                  >
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center shadow-md shadow-indigo-500/20">
                      <span className="text-white font-bold text-sm">G</span>
                    </div>
                    <span className="font-semibold text-[17px] tracking-tight bg-gradient-to-r from-indigo-700 to-violet-700 bg-clip-text text-transparent">
                      Gnanadhan
                    </span>
                  </Link>
                  <Button variant="ghost" size="icon" onClick={() => setMobileOpen(false)} className="h-8 w-8 text-slate-500 hover:bg-slate-100 rounded-lg">
                    <X className="h-5 w-5" />
                    <span className="sr-only">Close menu</span>
                  </Button>
                </div>

                {/* Logged-in user info in mobile */}
                {isLoggedIn && (
                  <div className="p-4 border-b border-indigo-100 bg-gradient-to-br from-indigo-50/50 to-violet-50/30">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center shadow-md shadow-indigo-500/20">
                        <span className="text-white font-bold text-sm">
                          {getInitials(user!.name)}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <p className="text-[14px] font-bold text-slate-800 truncate">
                          {user!.name}
                        </p>
                        <p className="text-[12px] text-slate-400 truncate">
                          {user!.email}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex-1 p-4 space-y-1">
                  {navLinks.map((link) => {
                    const isActive = pathname === link.href;
                    const Icon = link.icon;
                    const badge = link.badge;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between px-4 py-3 text-[15px] font-medium rounded-xl transition-colors ${isActive
                          ? "text-indigo-700 bg-indigo-50"
                          : "text-slate-700 hover:text-indigo-700 hover:bg-indigo-50"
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
                        <ChevronRight className={`w-4 h-4 ${isActive ? "text-indigo-600" : "text-indigo-300"}`} />
                      </Link>
                    );
                  })}
                </div>

                <div className="p-4 space-y-3 border-t border-indigo-100">
                  {isLoggedIn ? (
                    <>
                      <Link href="/profile" onClick={() => setMobileOpen(false)}>
                        <Button
                          variant="outline"
                          className="w-full h-11 rounded-xl text-[14px] font-medium border-indigo-200 text-indigo-700"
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
                        className="w-full h-11 rounded-xl text-[14px] font-medium border-rose-200 text-rose-600 hover:bg-rose-50"
                      >
                        <LogOut className="w-4 h-4 mr-2" />
                        Sign Out
                      </Button>
                    </>
                  ) : (
                    <>
                      <Link href="/register" onClick={() => setMobileOpen(false)}>
                        <Button
                          variant="ghost"
                          className="w-full h-11 rounded-xl text-[14px] font-medium text-slate-600 bg-transparent hover:bg-slate-50 border border-transparent"
                        >
                          Sign up
                        </Button>
                      </Link>
                      <Link href="/login" onClick={() => setMobileOpen(false)}>
                        <Button className="w-full h-11 rounded-xl text-[14px] font-medium bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white shadow-md shadow-indigo-500/20">
                          Login
                        </Button>
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </motion.header>
  );
}
