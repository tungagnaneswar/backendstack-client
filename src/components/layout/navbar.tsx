"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, X, ChevronRight } from "lucide-react";

const navLinks = [
  { href: "/products", label: "Products" },
  { href: "/solutions", label: "Solutions" },
  { href: "/pricing", label: "Pricing" },
  { href: "/learn", label: "Learn" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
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
            <span className="font-semibold text-[17px] tracking-tight bg-gradient-to-r from-indigo-700 to-violet-700 bg-clip-text text-transparent">
              Gnanadhan
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-2 text-[14px] font-medium rounded-lg transition-all duration-200 ${
                    isActive
                      ? "text-indigo-700 bg-indigo-50"
                      : "text-slate-600 hover:text-indigo-700 hover:bg-indigo-50/70"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link href="/login">
              <Button
                variant="ghost"
                className="text-[14px] font-medium text-slate-600 hover:text-indigo-700 h-9 px-4"
              >
                Login
              </Button>
            </Link>
            <Link href="/contact">
              <Button className="h-9 px-5 text-[14px] font-medium rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white shadow-md shadow-indigo-500/20">
                Get Started
                <ChevronRight className="w-3.5 h-3.5 ml-1" />
              </Button>
            </Link>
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
                </div>
                <div className="flex-1 p-4 space-y-1">
                  {navLinks.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between px-4 py-3 text-[15px] font-medium rounded-xl transition-colors ${
                          isActive
                            ? "text-indigo-700 bg-indigo-50"
                            : "text-slate-700 hover:text-indigo-700 hover:bg-indigo-50"
                        }`}
                      >
                        {link.label}
                        <ChevronRight className={`w-4 h-4 ${isActive ? "text-indigo-600" : "text-indigo-300"}`} />
                      </Link>
                    );
                  })}
                </div>
                <div className="p-4 space-y-3 border-t border-indigo-100">
                  <Link href="/login" onClick={() => setMobileOpen(false)}>
                    <Button
                      variant="outline"
                      className="w-full h-11 rounded-xl text-[14px] font-medium border-indigo-200 text-indigo-700"
                    >
                      Login
                    </Button>
                  </Link>
                  <Link href="/contact" onClick={() => setMobileOpen(false)}>
                    <Button className="w-full h-11 rounded-xl text-[14px] font-medium bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white shadow-md shadow-indigo-500/20">
                      Get Started
                    </Button>
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </motion.header>
  );
}
