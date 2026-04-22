"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, UserPlus, FileText, Building2, Clock } from "lucide-react";

const activities = [
  {
    icon: CheckCircle2,
    iconColor: "text-emerald-500",
    text: "Rahul Sharma placed at Google",
    detail: "CTC: ₹28 LPA",
    time: "2 min ago",
  },
  {
    icon: UserPlus,
    iconColor: "text-blue-500",
    text: "TCS added 15 new positions",
    detail: "Software Engineer roles",
    time: "18 min ago",
  },
  {
    icon: FileText,
    iconColor: "text-amber-500",
    text: "142 resumes submitted for Infosys drive",
    detail: "Deadline: Tomorrow",
    time: "1 hr ago",
  },
  {
    icon: Building2,
    iconColor: "text-violet-500",
    text: "Microsoft scheduled campus visit",
    detail: "Date: May 15, 2026",
    time: "2 hrs ago",
  },
  {
    icon: CheckCircle2,
    iconColor: "text-emerald-500",
    text: "Priya Patel placed at Amazon",
    detail: "CTC: ₹32 LPA",
    time: "3 hrs ago",
  },
  {
    icon: UserPlus,
    iconColor: "text-blue-500",
    text: "Flipkart registered as new recruiter",
    detail: "5 open positions",
    time: "5 hrs ago",
  },
];

export function RecentActivity() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="rounded-2xl border border-neutral-200/60 bg-white p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-[15px] font-semibold text-neutral-900">Recent Activity</h3>
        <button className="text-[12px] text-neutral-500 hover:text-neutral-700 font-medium transition-colors">
          View all
        </button>
      </div>
      <div className="space-y-4">
        {activities.map((activity, i) => (
          <div key={i} className="flex items-start gap-3 group">
            <div className="mt-0.5 flex-shrink-0">
              <activity.icon className={`w-4 h-4 ${activity.iconColor}`} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-medium text-neutral-800 leading-snug">
                {activity.text}
              </p>
              <p className="text-[12px] text-neutral-400 mt-0.5">{activity.detail}</p>
            </div>
            <span className="text-[11px] text-neutral-400 flex items-center gap-1 whitespace-nowrap flex-shrink-0">
              <Clock className="w-3 h-3" />
              {activity.time}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

const topStudents = [
  { name: "Rahul Sharma", dept: "CSE", score: 94, status: "Placed", company: "Google" },
  { name: "Priya Patel", dept: "CSE", score: 92, status: "Placed", company: "Amazon" },
  { name: "Arjun Reddy", dept: "ECE", score: 89, status: "Interviewing", company: "Microsoft" },
  { name: "Sneha Iyer", dept: "IT", score: 87, status: "Shortlisted", company: "Flipkart" },
  { name: "Vikram Singh", dept: "Mech", score: 85, status: "Applied", company: "Tata Motors" },
];

const statusColors: Record<string, string> = {
  Placed: "bg-emerald-100 text-emerald-700",
  Interviewing: "bg-blue-100 text-blue-700",
  Shortlisted: "bg-amber-100 text-amber-700",
  Applied: "bg-neutral-100 text-neutral-600",
};

export function TopStudents() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="rounded-2xl border border-neutral-200/60 bg-white p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-[15px] font-semibold text-neutral-900">Top Students</h3>
        <button className="text-[12px] text-neutral-500 hover:text-neutral-700 font-medium transition-colors">
          View all
        </button>
      </div>
      <div className="space-y-3">
        {topStudents.map((student, i) => (
          <div
            key={student.name}
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-neutral-50 transition-colors"
          >
            <span className="text-[12px] font-semibold text-neutral-400 w-5">
              #{i + 1}
            </span>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-neutral-200 to-neutral-300 flex items-center justify-center flex-shrink-0">
              <span className="text-[11px] font-bold text-neutral-600">
                {student.name.split(" ").map((n) => n[0]).join("")}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-medium text-neutral-800 truncate">
                {student.name}
              </p>
              <p className="text-[11px] text-neutral-400">{student.dept} · {student.company}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[13px] font-semibold text-neutral-800">
                {student.score}%
              </span>
              <Badge
                className={`${statusColors[student.status]} border-0 text-[10px] font-semibold px-2 py-0.5 rounded-full`}
              >
                {student.status}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
