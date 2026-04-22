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

const placementData = [
  { month: "Jul", placed: 120, offers: 180 },
  { month: "Aug", placed: 210, offers: 290 },
  { month: "Sep", placed: 340, offers: 420 },
  { month: "Oct", placed: 480, offers: 580 },
  { month: "Nov", placed: 620, offers: 710 },
  { month: "Dec", placed: 780, offers: 850 },
  { month: "Jan", placed: 950, offers: 1020 },
  { month: "Feb", placed: 1100, offers: 1180 },
  { month: "Mar", placed: 1280, offers: 1350 },
  { month: "Apr", placed: 1420, offers: 1500 },
];

const departmentData = [
  { dept: "CSE", placements: 92 },
  { dept: "ECE", placements: 78 },
  { dept: "Mech", placements: 65 },
  { dept: "Civil", placements: 52 },
  { dept: "EEE", placements: 71 },
  { dept: "IT", placements: 88 },
];

export function PlacementChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="rounded-2xl border border-neutral-200/60 bg-white p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-[15px] font-semibold text-neutral-900">
            Placement Trends
          </h3>
          <p className="text-[12px] text-neutral-400 mt-0.5">
            Cumulative placements vs offers this year
          </p>
        </div>
        <div className="flex items-center gap-4 text-[12px]">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-900" />
            Placed
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
            Offers
          </span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={placementData}>
          <defs>
            <linearGradient id="colorPlaced" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#171717" stopOpacity={0.1} />
              <stop offset="95%" stopColor="#171717" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f5" vertical={false} />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: "#a3a3a3" }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: "#a3a3a3" }}
          />
          <Tooltip
            contentStyle={{
              background: "#fff",
              border: "1px solid #e5e5e5",
              borderRadius: "12px",
              fontSize: "13px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
            }}
          />
          <Area
            type="monotone"
            dataKey="offers"
            stroke="#d4d4d4"
            strokeWidth={2}
            fill="none"
          />
          <Area
            type="monotone"
            dataKey="placed"
            stroke="#171717"
            strokeWidth={2}
            fill="url(#colorPlaced)"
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
      className="rounded-2xl border border-neutral-200/60 bg-white p-6"
    >
      <div className="mb-6">
        <h3 className="text-[15px] font-semibold text-neutral-900">
          Department-wise Placement %
        </h3>
        <p className="text-[12px] text-neutral-400 mt-0.5">
          Percentage of students placed by department
        </p>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={departmentData} barSize={32}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f5" vertical={false} />
          <XAxis
            dataKey="dept"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: "#a3a3a3" }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: "#a3a3a3" }}
            domain={[0, 100]}
          />
          <Tooltip
            contentStyle={{
              background: "#fff",
              border: "1px solid #e5e5e5",
              borderRadius: "12px",
              fontSize: "13px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
            }}
            formatter={(value: number) => [`${value}%`, "Placed"]}
          />
          <Bar dataKey="placements" fill="#171717" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
