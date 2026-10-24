"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Home,
  GraduationCap,
  FileText,
  Newspaper,
  Compass,
  LifeBuoy,
  Search,
} from "lucide-react";

export function NotFoundPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const handleGoBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  const quickLinks = [
    { label: "Courses", href: "/courses", icon: GraduationCap, desc: "Explore Java & DSA tracks" },
    { label: "Interview Prep", href: "/interview-prep", icon: FileText, desc: "Master technical rounds" },
    { label: "Articles", href: "/articles", icon: Newspaper, desc: "Deep-dives & JVM internals" },
    { label: "Support", href: "/contact", icon: LifeBuoy, desc: "Get help from the team" },
  ];

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] flex items-center justify-center pt-20 sm:pt-24 lg:pt-28 pb-12 sm:pb-16 px-4 sm:px-6 relative overflow-hidden bg-background text-foreground transition-colors duration-300">
      {/* Subtle Background Mesh & Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-35 dark:opacity-20 -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 w-[520px] h-[300px] bg-primary/15 dark:bg-primary/20 rounded-full blur-3xl -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 right-1/4 w-[360px] h-[220px] bg-cyan-500/10 dark:bg-sky-500/15 rounded-full blur-3xl -z-10"
      />

      {/* Main Content Container */}
      <motion.div
        className="relative z-10 max-w-xl w-full"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="relative group">
          {/* Card Ambient Border Glow */}
          <div
            aria-hidden="true"
            className="absolute -inset-0.5 bg-linear-to-r from-primary/30 via-teal-500/20 to-sky-500/30 rounded-3xl blur-md opacity-50 dark:opacity-40 group-hover:opacity-75 transition-opacity duration-500 -z-10"
          />

          {/* Elevated Glass Card */}
          <div className="relative bg-card/90 dark:bg-card/80 backdrop-blur-xl border border-border/80 shadow-2xl rounded-3xl p-6 sm:p-9 md:p-10 text-center transition-all duration-300">
            {/* Status Pill Badge */}
            <motion.div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/25 mb-6 shadow-2xs"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span>404 Error · Page Not Found</span>
            </motion.div>

            {/* Visual Centerpiece: 404 & Compass Icon */}
            <motion.div
              className="relative inline-flex items-center justify-center mb-5"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <span className="text-7xl sm:text-8xl md:text-9xl font-black tracking-tighter bg-linear-to-b from-foreground via-foreground/80 to-foreground/35 bg-clip-text text-transparent select-none">
                404
              </span>
              <div
                className="absolute -top-1 -right-3 w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary shadow-sm backdrop-blur-md"
                title="Lost compass"
              >
                <Compass className="w-5 h-5 sm:w-6 sm:h-6 animate-[spin_16s_linear_infinite]" />
              </div>
            </motion.div>

            {/* Heading */}
            <motion.h1
              className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mb-3"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              Lost in the Code Space?
            </motion.h1>

            {/* Description */}
            <motion.p
              className="text-muted-foreground text-sm sm:text-base max-w-md mx-auto leading-relaxed mb-8"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.25 }}
            >
              We couldn&apos;t locate the page or lesson you were looking for. It may have been renamed,
              relocated, or is temporarily unavailable. Let&apos;s guide you back.
            </motion.p>

            {/* Primary Action Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-8"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
            >
              <button
                type="button"
                onClick={handleGoBack}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-border bg-background/80 hover:bg-muted text-foreground text-sm font-semibold transition-all duration-200 hover:border-primary/40 active:scale-95"
              >
                <ArrowLeft className="w-4 h-4 text-muted-foreground" />
                <span>Go Back</span>
              </button>

              <Link
                href="/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-semibold shadow-md shadow-primary/25 transition-all duration-200 hover:scale-[1.02] active:scale-95"
              >
                <Home className="w-4 h-4" />
                <span>Return to Home</span>
              </Link>
            </motion.div>

            {/* Quick Links Section */}
            <motion.div
              className="pt-6 border-t border-border/70 text-left"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.35 }}
            >
              <div className="flex items-center justify-between mb-3 px-1">
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Popular Destinations
                </span>
                <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                  <Search className="w-3 h-3" /> Quick Navigation
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {quickLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="group flex items-center gap-3 p-2.5 rounded-xl border border-border/60 bg-background/50 hover:bg-muted/70 hover:border-primary/40 transition-all duration-200"
                    >
                      <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-200 shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs sm:text-sm font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                          {link.label}
                        </p>
                        <p className="text-[11px] text-muted-foreground truncate">
                          {link.desc}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </motion.div>

            {/* Bottom Support Link */}
            <div className="mt-6 pt-4 border-t border-border/40 text-center">
              <p className="text-xs text-muted-foreground">
                Need technical assistance?{" "}
                <Link
                  href="/contact"
                  className="text-primary hover:underline font-medium inline-flex items-center gap-1"
                >
                  Contact Support <LifeBuoy className="w-3 h-3 inline" />
                </Link>
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
