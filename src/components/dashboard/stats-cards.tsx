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
    color: "bg-blue-50 text-blue-600 border-blue-100",
    gradient: "from-blue-600 to-indigo-600",
  },
  {
    label: "Career Success",
    value: "3,291",
    change: "+28.3%",
    trend: "up" as const,
    icon: GraduationCap,
    color: "bg-emerald-50 text-emerald-600 border-emerald-100",
    gradient: "from-emerald-600 to-teal-600",
  },
  {
    label: "Avg Readiness",
    value: "82.4%",
    change: "+15.7%",
    trend: "up" as const,
    icon: TrendingUp,
    color: "bg-violet-50 text-violet-600 border-violet-100",
    gradient: "from-violet-600 to-purple-600",
  },
  {
    label: "Revenue",
    value: "₹24.5L",
    change: "+18.1%",
    trend: "up" as const,
    icon: IndianRupee,
    color: "bg-amber-50 text-amber-600 border-amber-100",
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
          className="group relative rounded-[2rem] border border-indigo-100/60 bg-white p-6 hover:shadow-2xl hover:shadow-indigo-500/10 hover:border-indigo-200 transition-all duration-500 overflow-hidden"
        >
          {/* Subtle hover background highlight */}
          <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500`} />
          
          <div className="relative z-10">
            <div className="flex items-start justify-between mb-5">
              <div className={`w-12 h-12 rounded-2xl ${stat.color} flex items-center justify-center border shadow-sm group-hover:scale-110 transition-transform`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div
                className={`flex items-center gap-1 text-[12px] font-black px-2.5 py-1.5 rounded-xl border ${
                  stat.trend === "up"
                    ? "text-emerald-700 bg-emerald-50 border-emerald-100"
                    : "text-rose-700 bg-rose-50 border-rose-100"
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
            
            <p className="text-[14px] text-slate-500 font-bold uppercase tracking-widest mb-1">{stat.label}</p>
            <div className="flex items-baseline gap-2">
              <p className="text-3xl font-black text-slate-900 tracking-tighter group-hover:text-indigo-600 transition-colors">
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
