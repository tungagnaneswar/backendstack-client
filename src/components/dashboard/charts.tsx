"use client";

import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const careerData = [
  { month: "Jul", success: 120, offers: 180 },
  { month: "Aug", success: 210, offers: 290 },
  { month: "Sep", success: 340, offers: 420 },
  { month: "Oct", success: 480, offers: 580 },
  { month: "Nov", success: 620, offers: 710 },
  { month: "Dec", success: 780, offers: 850 },
  { month: "Jan", success: 950, offers: 1020 },
  { month: "Feb", success: 1100, offers: 1180 },
  { month: "Mar", success: 1280, offers: 1350 },
  { month: "Apr", success: 1420, offers: 1500 },
];

const departmentData = [
  { dept: "CSE", success: 92, color: "#6366f1" },
  { dept: "ECE", success: 78, color: "#8b5cf6" },
  { dept: "Mech", success: 65, color: "#10b981" },
  { dept: "Civil", success: 52, color: "#f59e0b" },
  { dept: "EEE", success: 71, color: "#3b82f6" },
  { dept: "IT", success: 88, color: "#ec4899" },
];

export function CareerChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="rounded-[2.5rem] border border-indigo-100/60 bg-white p-8 shadow-2xl shadow-indigo-900/[0.03]"
    >
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-lg font-black text-slate-900 tracking-tight">
            Career Success Trends
          </h3>
          <p className="text-[13px] font-medium text-slate-400 mt-1">
            Student placements vs job offers this academic year
          </p>
        </div>
        <div className="flex items-center gap-4 text-[12px] font-bold">
          <span className="flex items-center gap-2 text-slate-600">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-600 shadow-lg shadow-indigo-500/30" />
            Success
          </span>
          <span className="flex items-center gap-2 text-slate-600">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-200" />
            Offers
          </span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={careerData}>
          <defs>
            <linearGradient id="colorSuccess" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorOffers" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#e2e8f0" stopOpacity={0.5} />
              <stop offset="95%" stopColor="#e2e8f0" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: "#94a3b8", fontWeight: 600 }}
            dy={10}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: "#94a3b8", fontWeight: 600 }}
            dx={-10}
          />
          <Tooltip
            contentStyle={{
              background: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: "16px",
              fontSize: "13px",
              fontWeight: 700,
              boxShadow: "0 10px 25px -5px rgba(99, 102, 241, 0.1)",
              padding: "12px",
            }}
          />
          <Area
            type="monotone"
            dataKey="offers"
            stroke="#e2e8f0"
            strokeWidth={3}
            fill="url(#colorOffers)"
            animationDuration={1500}
          />
          <Area
            type="monotone"
            dataKey="success"
            stroke="#6366f1"
            strokeWidth={4}
            fill="url(#colorSuccess)"
            animationDuration={2000}
          />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
}

export function DepartmentChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="rounded-[2.5rem] border border-indigo-100/60 bg-white p-8 shadow-2xl shadow-indigo-900/[0.03]"
    >
      <div className="mb-8">
        <h3 className="text-lg font-black text-slate-900 tracking-tight">
          Department-wise Performance
        </h3>
        <p className="text-[13px] font-medium text-slate-400 mt-1">
          Placements percentage mapped across major branches
        </p>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={departmentData} barSize={36}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
          <XAxis
            dataKey="dept"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: "#94a3b8", fontWeight: 600 }}
            dy={10}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: "#94a3b8", fontWeight: 600 }}
            domain={[0, 100]}
            dx={-10}
          />
          <Tooltip
            contentStyle={{
              background: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: "16px",
              fontSize: "13px",
              fontWeight: 700,
              boxShadow: "0 10px 25px -5px rgba(99, 102, 241, 0.1)",
              padding: "12px",
            }}
            cursor={{ fill: "#f8fafc", radius: 12 }}
            formatter={(value) => [`${value}%`, "Placement Rate"]}
          />
          <Bar 
            dataKey="success" 
            radius={[12, 12, 4, 4]}
            animationDuration={2000}
          >
            {departmentData.map((entry, index) => (
              <Bar key={`cell-${index}`} dataKey="success" fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
