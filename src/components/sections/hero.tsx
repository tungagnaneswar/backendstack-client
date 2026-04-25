"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, Sparkles } from "lucide-react";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden">
      {/* Vibrant background gradient mesh */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50" />
      
      {/* Background grid with color tint */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e0e7ff_1px,transparent_1px),linear-gradient(to_bottom,#e0e7ff_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]" />

      {/* Colorful gradient orbs */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gradient-to-br from-violet-300/40 via-indigo-300/30 to-transparent rounded-full blur-3xl animate-pulse" />
      <div className="absolute top-20 right-1/4 w-[500px] h-[500px] bg-gradient-to-bl from-amber-200/30 via-pink-200/25 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-1/3 w-[400px] h-[400px] bg-gradient-to-tr from-emerald-200/20 via-cyan-200/15 to-transparent rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-indigo-50 to-violet-50 border border-indigo-200/80 mb-8 shadow-sm shadow-indigo-100">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span className="text-[13px] font-medium bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                AI-Powered Education Platform
              </span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-bold tracking-tight text-slate-900 leading-[1.08] mb-6"
          >
            Build the Future of{" "}
            <span className="relative">
              <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 bg-clip-text text-transparent">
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
            className="text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed"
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
            <Link href="/learn/java-basics">
              <Button
                size="lg"
                className="h-12 px-7 text-[15px] font-medium rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-indigo-500/30 transition-all duration-300"
              >
                Start Learning
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="#learn">
              <Button
                size="lg"
                variant="outline"
                className="h-12 px-7 text-[15px] font-medium rounded-2xl border-indigo-200 text-indigo-700 hover:bg-indigo-50 hover:border-indigo-300 transition-all duration-300"
              >
                <BookOpen className="w-4 h-4 mr-2" />
                Explore Courses
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Learning Preview */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 relative"
        >
          <div className="relative rounded-2xl border border-indigo-200/60 bg-white/90 backdrop-blur-sm shadow-2xl shadow-indigo-900/[0.08] overflow-hidden">
            {/* Browser Chrome */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-indigo-100/60 bg-gradient-to-r from-slate-50 to-indigo-50/50">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400/80" />
                <div className="w-3 h-3 rounded-full bg-amber-400/80" />
                <div className="w-3 h-3 rounded-full bg-green-400/80" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="px-4 py-1 rounded-lg bg-white border border-indigo-100 text-[12px] text-indigo-400 font-mono min-w-[200px] text-center">
                  gnanadhan.com/learn
                </div>
              </div>
              <div className="w-16" />
            </div>

            {/* Learning Mock Content */}
            <div className="p-6 bg-gradient-to-b from-indigo-50/30 to-white">
              <div className="grid grid-cols-4 gap-4 mb-6">
                {[
                  { label: "Courses Completed", value: "24", change: "+4", color: "from-blue-500 to-indigo-500" },
                  { label: "Learning Hours", value: "142h", change: "+12h", color: "from-emerald-500 to-teal-500" },
                  { label: "Skills Earned", value: "12", change: "+2", color: "from-violet-500 to-purple-500" },
                  { label: "Success Rate", value: "94%", change: "+3%", color: "from-amber-500 to-orange-500" },
                ].map((stat, i) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-indigo-100/60 bg-white p-4 shadow-sm hover:shadow-md transition-shadow duration-300"
                  >
                    <p className="text-[12px] text-slate-500 font-medium mb-1">
                      {stat.label}
                    </p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl font-semibold text-slate-800">
                        {stat.value}
                      </span>
                      <span className="text-[11px] font-medium text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md">
                        {stat.change}
                      </span>
                    </div>
                    <div className={`h-1 mt-2 rounded-full bg-gradient-to-r ${stat.color} opacity-60`} />
                  </div>
                ))}
              </div>

              {/* Learning Progress Mock */}
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2 rounded-xl border border-indigo-100/60 bg-white p-4 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[13px] font-semibold text-slate-800">
                      Recent Activity
                    </span>
                    <span className="text-[11px] text-slate-400">
                      Last 7 days
                    </span>
                  </div>
                  <div className="space-y-4">
                    {[
                      { item: "Introduction to Java", status: "Completed", date: "2 days ago", icon: "✅" },
                      { item: "Data Structures Basics", status: "In Progress", date: "Today", icon: "⚡" },
                      { item: "Spring Boot Pro", status: "Upcoming", date: "Next week", icon: "📚" },
                    ].map((act, i) => (
                      <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-100">
                        <div className="flex items-center gap-3">
                          <span className="text-lg">{act.icon}</span>
                          <div>
                            <p className="text-[12px] font-medium text-slate-800">{act.item}</p>
                            <p className="text-[10px] text-slate-500">{act.date}</p>
                          </div>
                        </div>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                          act.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' : 
                          act.status === 'In Progress' ? 'bg-amber-100 text-amber-700' : 'bg-slate-200 text-slate-600'
                        }`}>
                          {act.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-xl border border-indigo-100/60 bg-white p-4 shadow-sm">
                  <span className="text-[13px] font-semibold text-slate-800">
                    My Path
                  </span>
                  <div className="mt-4 space-y-4">
                    {[
                      { skill: "Java Mastery", pct: 85, color: "from-blue-500 to-cyan-400" },
                      { skill: "Web Dev", pct: 45, color: "from-violet-500 to-purple-400" },
                      { skill: "Interview Prep", pct: 20, color: "from-emerald-500 to-teal-400" },
                    ].map((item) => (
                      <div key={item.skill}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[12px] text-slate-600">
                            {item.skill}
                          </span>
                          <span className="text-[11px] text-slate-400">
                            {item.pct}%
                          </span>
                        </div>
                        <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full bg-gradient-to-r ${item.color} rounded-full`}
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
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-gradient-to-b from-indigo-300/30 to-transparent blur-xl" />
        </motion.div>
      </div>
    </section>
  );
}
