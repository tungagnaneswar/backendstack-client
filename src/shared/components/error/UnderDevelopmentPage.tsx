"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Home,
  Sparkles,
  GraduationCap,
  FileText,
  Hammer,
  CheckCircle2,
} from "lucide-react";

interface UnderDevelopmentPageProps {
  featureName?: string;
  subtitle?: string;
  showBackButton?: boolean;
}

export function UnderDevelopmentPage({
  featureName = "Feature",
  subtitle = "We're actively engineering this section. It will be available in an upcoming release.",
  showBackButton = true,
}: UnderDevelopmentPageProps) {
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

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] flex items-center justify-center pt-20 sm:pt-24 lg:pt-28 pb-12 sm:pb-16 px-4 sm:px-6 relative overflow-hidden bg-background text-foreground transition-colors duration-300">
      {/* Background Mesh & Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-35 dark:opacity-20 -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 w-[520px] h-[300px] bg-primary/15 dark:bg-primary/20 rounded-full blur-3xl -z-10"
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
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span>Under Development · Coming Soon</span>
            </motion.div>

            {/* Icon Graphic */}
            <motion.div
              className="flex justify-center mb-6"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-primary/25 rounded-2xl blur-xl" />
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center text-primary shadow-md">
                  <Hammer className="w-8 h-8 sm:w-10 sm:h-10" />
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
              {featureName} is on the Roadmap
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

            {/* Feature Checklist */}
            <motion.div
              className="mb-8 p-4 rounded-2xl bg-muted/40 border border-border/60 text-left space-y-2.5 max-w-md mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.3 }}
            >
              {[
                "Architecture design & specification complete",
                "High-performance implementation in progress",
                "Community testing & verification upcoming",
              ].map((step, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-foreground/85">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  <span>{step}</span>
                </div>
              ))}
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-8"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.35 }}
            >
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
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <span className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 px-1">
                Explore Available Features
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  { label: "Interactive Courses", href: "/courses", icon: GraduationCap },
                  { label: "Interview Preparation", href: "/interview-prep", icon: FileText },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="group flex items-center gap-3 p-2.5 rounded-xl border border-border/60 bg-background/50 hover:bg-muted/70 hover:border-primary/40 transition-all duration-200"
                    >
                      <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-xs sm:text-sm font-semibold text-foreground truncate group-hover:text-primary transition-colors">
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
