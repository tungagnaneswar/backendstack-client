"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Sparkles } from "lucide-react";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]" />

      {/* Gradient orbs */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gradient-to-br from-violet-200/30 via-blue-200/20 to-transparent rounded-full blur-3xl" />
      <div className="absolute top-20 right-1/4 w-[500px] h-[500px] bg-gradient-to-bl from-amber-100/20 via-rose-100/10 to-transparent rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-100 border border-neutral-200/80 mb-8">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span className="text-[13px] font-medium text-neutral-600">
                AI-Powered Education Platform
              </span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-bold tracking-tight text-neutral-900 leading-[1.08] mb-6"
          >
            Build the Future of{" "}
            <span className="relative">
              <span className="bg-gradient-to-r from-neutral-900 via-neutral-700 to-neutral-500 bg-clip-text text-transparent">
                Learning in India
              </span>
              <motion.span
                className="absolute bottom-1 left-0 right-0 h-[3px] bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 rounded-full"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              />
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-lg sm:text-xl text-neutral-500 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            AI-powered software for students, schools, colleges, and career
            success. One platform to transform every step of the education
            journey.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/contact">
              <Button
                size="lg"
                className="h-12 px-7 text-[15px] font-medium rounded-2xl bg-neutral-900 hover:bg-neutral-800 text-white shadow-lg shadow-neutral-900/10 hover:shadow-xl hover:shadow-neutral-900/20 transition-all duration-300"
              >
                Start Free
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="h-12 px-7 text-[15px] font-medium rounded-2xl border-neutral-300 text-neutral-700 hover:bg-neutral-50 hover:border-neutral-400 transition-all duration-300"
              >
                <Play className="w-4 h-4 mr-2" />
                Book Demo
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 relative"
        >
          <div className="relative rounded-2xl border border-neutral-200/80 bg-white shadow-2xl shadow-neutral-900/[0.08] overflow-hidden">
            {/* Browser Chrome */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-neutral-100 bg-neutral-50/80">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400/80" />
                <div className="w-3 h-3 rounded-full bg-amber-400/80" />
                <div className="w-3 h-3 rounded-full bg-green-400/80" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="px-4 py-1 rounded-lg bg-white border border-neutral-200 text-[12px] text-neutral-400 font-mono min-w-[200px] text-center">
                  app.gnanadhan.com/dashboard
                </div>
              </div>
              <div className="w-16" />
            </div>

            {/* Dashboard Mock Content */}
            <div className="p-6 bg-gradient-to-b from-neutral-50/50 to-white">
              <div className="grid grid-cols-4 gap-4 mb-6">
                {[
                  { label: "Active Students", value: "12,847", change: "+12%" },
                  { label: "Placements", value: "3,291", change: "+28%" },
                  { label: "Avg Score", value: "78.4%", change: "+5%" },
                  { label: "Revenue", value: "₹24.5L", change: "+18%" },
                ].map((stat, i) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-neutral-100 bg-white p-4 shadow-sm"
                  >
                    <p className="text-[12px] text-neutral-500 font-medium mb-1">
                      {stat.label}
                    </p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl font-semibold text-neutral-900">
                        {stat.value}
                      </span>
                      <span className="text-[11px] font-medium text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md">
                        {stat.change}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Chart area mock */}
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2 rounded-xl border border-neutral-100 bg-white p-4 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[13px] font-semibold text-neutral-800">
                      Placement Analytics
                    </span>
                    <span className="text-[11px] text-neutral-400">
                      Last 6 months
                    </span>
                  </div>
                  <div className="flex items-end gap-2 h-32">
                    {[40, 55, 65, 50, 75, 90, 70, 85, 95, 80, 88, 92].map(
                      (h, i) => (
                        <div
                          key={i}
                          className="flex-1 bg-gradient-to-t from-neutral-900 to-neutral-600 rounded-t-md opacity-90"
                          style={{ height: `${h}%` }}
                        />
                      )
                    )}
                  </div>
                </div>
                <div className="rounded-xl border border-neutral-100 bg-white p-4 shadow-sm">
                  <span className="text-[13px] font-semibold text-neutral-800">
                    Top Skills
                  </span>
                  <div className="mt-4 space-y-3">
                    {[
                      { skill: "Python", pct: 89 },
                      { skill: "DSA", pct: 76 },
                      { skill: "React", pct: 71 },
                      { skill: "SQL", pct: 68 },
                    ].map((item) => (
                      <div key={item.skill}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[12px] text-neutral-600">
                            {item.skill}
                          </span>
                          <span className="text-[11px] text-neutral-400">
                            {item.pct}%
                          </span>
                        </div>
                        <div className="h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-neutral-800 rounded-full"
                            style={{ width: `${item.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Glow effect */}
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-gradient-to-b from-neutral-200/40 to-transparent blur-xl" />
        </motion.div>
      </div>
    </section>
  );
}
