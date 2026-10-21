"use client";

import { motion } from "framer-motion";
import { Users, GraduationCap, TrendingUp, Wallet, ArrowUpRight, ArrowDownRight } from "lucide-react";

const stats = [
  {
    label: "Total Students",
    value: "12,847",
    change: "+12.5%",
    trend: "up" as const,
    icon: Users,
    color: "bg-blue-500/15 text-blue-400 border-blue-500/20",
    gradient: "from-blue-600 to-indigo-600",
  },
  {
    label: "Career Success",
    value: "3,291",
    change: "+28.3%",
    trend: "up" as const,
    icon: GraduationCap,
    color: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
    gradient: "from-emerald-600 to-teal-600",
  },
  {
    label: "Avg Readiness",
    value: "82.4%",
    change: "+15.7%",
    trend: "up" as const,
    icon: TrendingUp,
    color: "bg-violet-500/15 text-violet-400 border-violet-500/20",
    gradient: "from-violet-600 to-purple-600",
  },
  {
    label: "Revenue",
    value: "₹24.5L",
    change: "+18.1%",
    trend: "up" as const,
    icon: Wallet,
    color: "bg-amber-500/15 text-amber-400 border-amber-500/20",
    gradient: "from-amber-600 to-orange-600",
  },
];

export function StatsCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: i * 0.08 }}
          className="group relative rounded-[2rem] border border-border bg-card p-6 shadow-lg shadow-primary/15 hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-1 hover:border-primary/40 transition-all duration-500 overflow-hidden"
        >
          {/* Subtle hover background highlight */}
          <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-[0.05] transition-opacity duration-500`} />

          <div className="relative z-10">
            <div className="flex items-start justify-between mb-5">
              <div className={`w-12 h-12 rounded-2xl ${stat.color} flex items-center justify-center border shadow-sm group-hover:scale-110 transition-transform`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div
                className={`flex items-center gap-1 text-[12px] font-black px-2.5 py-1.5 rounded-xl border ${stat.trend === "up"
                    ? "text-emerald-400 bg-emerald-500/15 border-emerald-500/20"
                    : "text-rose-400 bg-rose-500/15 border-rose-500/20"
                  }`}
              >
                {stat.trend === "up" ? (
                  <ArrowUpRight className="w-3.5 h-3.5" />
                ) : (
                  <ArrowDownRight className="w-3.5 h-3.5" />
                )}
                {stat.change}
              </div>
            </div>

            <p className="text-[14px] text-muted-foreground font-bold uppercase tracking-widest mb-1">{stat.label}</p>
            <div className="flex items-baseline gap-2">
              <p className="text-3xl font-black text-foreground tracking-tighter group-hover:text-primary transition-colors">
                {stat.value}
              </p>
              <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${stat.gradient} opacity-0 group-hover:opacity-100 transition-all`} />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
