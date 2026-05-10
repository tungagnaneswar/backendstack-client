"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, ChevronRight, GraduationCap, Bot, FileText, LogOut, User, ChevronDown, X, Search, Wrench, Briefcase, Newspaper } from "lucide-react";
import { logoutAction } from "@/apiService/authApi";
import { Input } from "@/components/ui/input";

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

const toolsSubLinks = [
  { href: "/resume-builder", label: "AI Resume Builder", icon: Bot, description: "Create ATS-friendly resumes" },
  { href: "/cover-letter", label: "Cover Letter Generator", icon: FileText, description: "AI-powered cover letters" },
  { href: "/mock-interview", label: "AI Mock Interview", icon: Briefcase, description: "Practice with AI" }
];

const publicNavLinks: NavLink[] = [
  { href: "/courses", label: "Courses", icon: GraduationCap },
  { href: "/interview-prep", label: "Interview Prep", icon: FileText },
  { href: "/articles", label: "Articles", icon: Newspaper },
  { label: "Tools", icon: Wrench, subLinks: toolsSubLinks },
];

const authNavLinks: NavLink[] = [
  { href: "/courses", label: "Courses", icon: GraduationCap },
  { href: "/interview-prep", label: "Interview Prep", icon: FileText },
  { href: "/articles", label: "Articles", icon: Newspaper },
  { label: "Tools", icon: Wrench, subLinks: toolsSubLinks },
];

const SEARCH_PLACEHOLDERS = ["courses...", "articles...", "Java...", "Python...", "DSA...", "System Design..."];

export function Navbar({ user }: { user?: NavUser | null }) {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [placeholderText, setPlaceholderText] = useState("Search ");
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const isLoggedIn = !!user;

  useEffect(() => {
    const currentWord = SEARCH_PLACEHOLDERS[placeholderIndex];
    const baseText = "Search ";
    let timer: NodeJS.Timeout;

    if (isDeleting) {
      if (charIndex > 0) {
        timer = setTimeout(() => {
          setPlaceholderText(baseText + currentWord.substring(0, charIndex - 1));
          setCharIndex(charIndex - 1);
        }, 50);
      } else {
        setIsDeleting(false);
        setPlaceholderIndex((prev) => (prev + 1) % SEARCH_PLACEHOLDERS.length);
      }
    } else {
      if (charIndex < currentWord.length) {
        timer = setTimeout(() => {
          setPlaceholderText(baseText + currentWord.substring(0, charIndex + 1));
          setCharIndex(charIndex + 1);
        }, 100);
      } else {
        timer = setTimeout(() => setIsDeleting(true), 2000);
      }
    }

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, placeholderIndex]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
      setMobileOpen(false);
    }
  };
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
      <nav className="container-page">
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
              const isActive = link.href ? pathname === link.href : false;
              const Icon = link.icon;
              const badge = link.badge;

              if (link.subLinks) {
                return (
                  <div key={link.label} className="relative group">
                    <button
                      className={`px-3.5 py-2 text-[15px] font-medium rounded-lg transition-all duration-200 flex items-center gap-1.5 text-slate-600 hover:text-indigo-700 hover:bg-indigo-50/70`}
                    >
                      {Icon && <Icon className="w-4 h-4" />}
                      {link.label}
                      <ChevronDown className="w-3.5 h-3.5 ml-0.5 group-hover:rotate-180 transition-transform duration-200" />
                    </button>
                    
                    <div className="absolute top-full left-0 mt-1 w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-2 group-hover:translate-y-0">
                      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xl shadow-slate-200/50 p-2 overflow-hidden">
                        {link.subLinks.map((sub) => {
                          const SubIcon = sub.icon;
                          return (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-indigo-50/60 transition-colors"
                            >
                              {SubIcon && (
                                <div className="mt-0.5 p-1.5 bg-indigo-100 text-indigo-600 rounded-lg">
                                  <SubIcon className="w-4 h-4" />
                                </div>
                              )}
                              <div>
                                <div className="text-[14px] font-medium text-slate-700">{sub.label}</div>
                                {sub.description && (
                                  <div className="text-[12px] text-slate-500 mt-0.5 leading-tight">{sub.description}</div>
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
            <form onSubmit={handleSearch} className="relative group hidden xl:block mr-2">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
              <Input
                type="search"
                placeholder={placeholderText}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-9 w-[220px] rounded-xl bg-slate-50 border-slate-200/80 focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-indigo-500/20 focus-visible:border-indigo-400 transition-all text-[14px]"
              />
            </form>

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
                    className="text-[14px] font-medium text-slate-600 hover:text-indigo-700 h-9 px-4 bg-transparent"
                  >
                    Sign up
                  </Button>
                </Link>
                <Link href="/login">
                  <Button className="h-9 px-5 text-[14px] font-medium rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white shadow-md shadow-indigo-500/20">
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

                <div className="p-4 border-b border-indigo-100">
                  <form onSubmit={handleSearch} className="relative group">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                    <Input
                      type="search"
                      placeholder={placeholderText}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9 h-11 w-full rounded-xl bg-slate-50 border-slate-200 focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-indigo-500/20 focus-visible:border-indigo-400 transition-all text-[15px]"
                    />
                  </form>
                </div>

                <div className="flex-1 p-4 space-y-1 pt-2">
                  {navLinks.map((link) => {
                    const isActive = link.href ? pathname === link.href : false;
                    const Icon = link.icon;
                    const badge = link.badge;

                    if (link.subLinks) {
                      return (
                        <div key={link.label} className="space-y-1">
                          <div className="flex items-center px-4 py-3 text-[15px] font-medium text-slate-500">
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
                                    ? "text-indigo-700 bg-indigo-50"
                                    : "text-slate-600 hover:text-indigo-700 hover:bg-indigo-50"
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
