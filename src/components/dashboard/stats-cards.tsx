"use client";

import { motion } from "framer-motion";
import { Users, GraduationCap, TrendingUp, IndianRupee, ArrowUpRight, ArrowDownRight } from "lucide-react";

const stats = [
  {
    label: "Total Students",
    value: "12,847",
    change: "+12.5%",
    trend: "up" as const,
    icon: Users,
    color: "bg-blue-50 text-blue-600",
  },
  {
    label: "Placed Students",
    value: "3,291",
    change: "+28.3%",
    trend: "up" as const,
    icon: GraduationCap,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    label: "Avg CTC",
    value: "₹8.2 LPA",
    change: "+15.7%",
    trend: "up" as const,
    icon: TrendingUp,
    color: "bg-violet-50 text-violet-600",
  },
  {
    label: "Revenue",
    value: "₹24.5L",
    change: "+18.1%",
    trend: "up" as const,
    icon: IndianRupee,
    color: "bg-amber-50 text-amber-600",
  },
];

export function StatsCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: i * 0.08 }}
          className="rounded-2xl border border-neutral-200/60 bg-white p-5 hover:shadow-md hover:border-neutral-300/80 transition-all duration-300"
        >
          <div className="flex items-start justify-between mb-4">
            <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center`}>
              <stat.icon className="w-5 h-5" />
            </div>
            <div
              className={`flex items-center gap-1 text-[12px] font-semibold px-2 py-1 rounded-lg ${
                stat.trend === "up"
                  ? "text-emerald-700 bg-emerald-50"
                  : "text-red-700 bg-red-50"
              }`}
            >
              {stat.trend === "up" ? (
                <ArrowUpRight className="w-3 h-3" />
              ) : (
                <ArrowDownRight className="w-3 h-3" />
              )}
              {stat.change}
            </div>
          </div>
          <p className="text-[13px] text-neutral-500 font-medium mb-1">{stat.label}</p>
          <p className="text-2xl font-bold text-neutral-900 tracking-tight">{stat.value}</p>
        </motion.div>
      ))}
    </div>
  );
}
