"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Home,
  RotateCcw,
  AlertTriangle,
  GraduationCap,
  FileText,
  LifeBuoy,
} from "lucide-react";

interface ErrorPageProps {
  title?: string;
  subtitle?: string;
  error?: Error & { digest?: string };
  reset?: () => void;
  showBackButton?: boolean;
  featureName?: string;
}

export function ErrorPage({
  title = "Something Went Wrong",
  subtitle = "An unexpected error occurred while processing your request. Our team has been notified.",
  error,
  reset,
  showBackButton = true,
  featureName,
}: ErrorPageProps) {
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

  const displayTitle = featureName ? `${featureName}` : title;

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] flex items-center justify-center pt-20 sm:pt-24 lg:pt-28 pb-12 sm:pb-16 px-4 sm:px-6 relative overflow-hidden bg-background text-foreground transition-colors duration-300">
      {/* Subtle Background Mesh & Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-35 dark:opacity-20 -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 w-[520px] h-[300px] bg-rose-500/10 dark:bg-rose-500/15 rounded-full blur-3xl -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 right-1/4 w-[360px] h-[220px] bg-primary/10 dark:bg-primary/15 rounded-full blur-3xl -z-10"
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
            className="absolute -inset-0.5 bg-linear-to-r from-rose-500/30 via-amber-500/20 to-primary/30 rounded-3xl blur-md opacity-50 dark:opacity-40 group-hover:opacity-75 transition-opacity duration-500 -z-10"
          />

          {/* Elevated Glass Card */}
          <div className="relative bg-card/90 dark:bg-card/80 backdrop-blur-xl border border-border/80 shadow-2xl rounded-3xl p-6 sm:p-9 md:p-10 text-center transition-all duration-300">
            {/* Status Pill Badge */}
            <motion.div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/25 mb-6 shadow-2xs"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
              <span>Application Error · Recovery Available</span>
            </motion.div>

            {/* Icon Graphic */}
            <motion.div
              className="flex justify-center mb-6"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-rose-500/20 rounded-2xl blur-xl" />
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-600 dark:text-rose-400 shadow-md">
                  <AlertTriangle className="w-8 h-8 sm:w-10 sm:h-10" />
                </div>
              </div>
            </motion.div>

            {/* Title */}
            <motion.h1
              className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mb-3"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              {displayTitle}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              className="text-muted-foreground text-sm sm:text-base max-w-md mx-auto leading-relaxed mb-6"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.25 }}
            >
              {subtitle}
            </motion.p>

            {/* Error Digest (if present) */}
            {error?.digest && (
              <div className="mb-6 p-2.5 rounded-lg bg-muted/60 border border-border/70 text-[11px] text-muted-foreground font-mono inline-block max-w-full truncate">
                Incident ID: <span className="text-foreground">{error.digest}</span>
              </div>
            )}

            {/* Action Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-8"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
            >
              {reset && (
                <button
                  type="button"
                  onClick={reset}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-semibold shadow-md shadow-primary/25 transition-all duration-200 hover:scale-[1.02] active:scale-95"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Try Again</span>
                </button>
              )}

              {showBackButton && (
                <button
                  type="button"
                  onClick={handleGoBack}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-border bg-background/80 hover:bg-muted text-foreground text-sm font-semibold transition-all duration-200 hover:border-primary/40 active:scale-95"
                >
                  <ArrowLeft className="w-4 h-4 text-muted-foreground" />
                  <span>Go Back</span>
                </button>
              )}

              <Link
                href="/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-border bg-background/80 hover:bg-muted text-foreground text-sm font-semibold transition-all duration-200 hover:border-primary/40 active:scale-95"
              >
                <Home className="w-4 h-4 text-muted-foreground" />
                <span>Home</span>
              </Link>
            </motion.div>

            {/* Quick Links Section */}
            <motion.div
              className="pt-6 border-t border-border/70 text-left"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.35 }}
            >
              <span className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 px-1">
                Safe Destinations
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  { label: "Courses", href: "/courses", icon: GraduationCap },
                  { label: "Interview Prep", href: "/interview-prep", icon: FileText },
                  { label: "Contact Support", href: "/contact", icon: LifeBuoy },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="group flex items-center gap-2.5 p-2.5 rounded-xl border border-border/60 bg-background/50 hover:bg-muted/70 hover:border-primary/40 transition-all duration-200"
                    >
                      <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors shrink-0">
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-xs font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                        {item.label}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
