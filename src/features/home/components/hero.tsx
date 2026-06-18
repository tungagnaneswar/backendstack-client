"use client";

import { motion } from "framer-motion";
import { Button } from "@/shared/ui/button";
import { ArrowRight, BookOpen, Sparkles, Users, Award, TrendingUp } from "lucide-react";
import Link from "next/link";

const stats = [
  { value: "10K+", label: "Active Learners", icon: Users },
  { value: "50+", label: "Hands-on Courses", icon: BookOpen },
  { value: "95%", label: "Completion Rate", icon: TrendingUp },
  { value: "4.8★", label: "Avg. Rating", icon: Award },
];

export function HeroSection() {
  return (
    <section id="hero" className="relative min-h-[100vh] flex items-center justify-center overflow-hidden">
      {/* Dark-navy background */}
      <div className="absolute inset-0 bg-background" />

      {/* Subtle grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,oklch(0.55_0.22_270_/_0.06)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.55_0.22_270_/_0.06)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]" />

      {/* Vibrant gradient orbs — more visible in dark */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gradient-to-br from-violet-600/20 via-indigo-600/15 to-transparent rounded-full blur-3xl animate-pulse" />
      <div className="absolute top-20 right-1/4 w-[500px] h-[500px] bg-gradient-to-bl from-purple-600/15 via-pink-600/10 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-1/3 w-[400px] h-[400px] bg-gradient-to-tr from-emerald-600/10 via-cyan-600/8 to-transparent rounded-full blur-3xl" />

      <div className="relative container-page pt-28 sm:pt-32 pb-16 sm:pb-20">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-8 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-[13px] font-medium bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                Free Courses · Hands-on Learning · Career Ready
              </span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-[64px] font-bold tracking-tight text-foreground leading-[1.1] mb-6"
          >
            Learn to Code.{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
                Build Your Future.
              </span>
              <motion.span
                className="absolute -bottom-1 left-0 w-full h-[3px] bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 rounded-full"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                style={{ transformOrigin: "left" }}
              />
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Master Java, Python, React, DSA, and System Design with Structured,
            Project-based Articles Completely Free. from Zero to Job-Ready.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/courses">
              <Button
                size="lg"
                className="h-12 px-7 text-[15px] font-medium rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-indigo-500/30 transition-all duration-300"
              >
                Start Learning — It&apos;s Free
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/articles">
              <Button
                size="lg"
                variant="outline"
                className="h-12 px-7 text-[15px] font-medium rounded-2xl border-primary/40 text-primary hover:bg-primary/10 hover:border-primary/60 transition-all duration-300"
              >
                <BookOpen className="w-4 h-4 mr-2" />
                Explore Articles
              </Button>
            </Link>
          </motion.div>

          {/* Social Proof Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-16 sm:mt-20 relative"
          >
            <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full -z-10" />
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 max-w-4xl mx-auto p-8 rounded-3xl bg-card/80 backdrop-blur-xl border border-border shadow-2xl shadow-black/40">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center group relative z-10">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/15 group-hover:bg-primary/25 transition-colors mb-4 border border-primary/20">
                    <stat.icon className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-2xl sm:text-3xl font-black text-foreground tracking-tight">
                    {stat.value}
                  </p>
                  <p className="text-[13px] text-muted-foreground font-medium mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
