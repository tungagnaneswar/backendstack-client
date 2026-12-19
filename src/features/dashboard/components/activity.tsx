"use client";

import { motion } from "framer-motion";
import { Badge } from "@/shared/ui/badge";
import { CheckCircle2, UserPlus, FileText, Building2, Clock, Star } from "lucide-react";

const activities = [
  {
    icon: CheckCircle2,
    iconColor: "text-emerald-400",
    iconBg: "bg-emerald-500/15",
    text: "Rahul Sharma secured a role at Google",
    detail: "CTC: ₹28 LPA",
    time: "2 min ago",
  },
  {
    icon: UserPlus,
    iconColor: "text-blue-400",
    iconBg: "bg-blue-500/15",
    text: "TCS added 15 new positions",
    detail: "Software Engineer roles",
    time: "18 min ago",
  },
  {
    icon: FileText,
    iconColor: "text-amber-400",
    iconBg: "bg-amber-500/15",
    text: "142 resumes submitted for Infosys drive",
    detail: "Deadline: Tomorrow",
    time: "1 hr ago",
  },
  {
    icon: Building2,
    iconColor: "text-violet-400",
    iconBg: "bg-violet-500/15",
    text: "Microsoft scheduled campus visit",
    detail: "Date: May 15, 2026",
    time: "2 hrs ago",
  },
  {
    icon: CheckCircle2,
    iconColor: "text-emerald-400",
    iconBg: "bg-emerald-500/15",
    text: "Priya Patel secured a role at Amazon",
    detail: "CTC: ₹32 LPA",
    time: "3 hrs ago",
  },
];

export function RecentActivity() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="rounded-[2.5rem] border border-border bg-card p-8 shadow-2xl shadow-primary/10"
    >
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-lg font-black text-foreground tracking-tight">Recent Activity</h3>
          <p className="text-[13px] font-medium text-muted-foreground mt-1">Real-time updates from your institution</p>
        </div>
        <button className="text-[13px] text-primary hover:text-primary/80 font-bold px-4 py-2 rounded-xl hover:bg-primary/10 transition-all">
          View all
        </button>
      </div>
      <div className="space-y-6">
        {activities.map((activity, i) => (
          <div key={i} className="flex items-start gap-4 group cursor-default">
            <div className={`mt-0.5 flex-shrink-0 w-10 h-10 rounded-xl ${activity.iconBg} flex items-center justify-center border border-transparent group-hover:border-border shadow-sm group-hover:scale-110 transition-all duration-300`}>
              <activity.icon className={`w-5 h-5 ${activity.iconColor}`} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[14px] font-bold text-foreground/90 leading-tight group-hover:text-primary transition-colors">
                {activity.text}
              </p>
              <p className="text-[13px] text-muted-foreground font-medium mt-1">{activity.detail}</p>
            </div>
            <span className="text-[11px] font-bold text-muted-foreground flex items-center gap-1 whitespace-nowrap flex-shrink-0 bg-secondary/60 px-2 py-1 rounded-lg">
              <Clock className="w-3 h-3 text-primary" />
              {activity.time}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

const topStudents = [
  { name: "Rahul Sharma", dept: "CSE", score: 94, status: "Success", company: "Google", gradient: "from-blue-500 to-indigo-500" },
  { name: "Priya Patel", dept: "CSE", score: 92, status: "Success", company: "Amazon", gradient: "from-violet-500 to-purple-500" },
  { name: "Arjun Reddy", dept: "ECE", score: 89, status: "Interview", company: "Microsoft", gradient: "from-emerald-500 to-teal-500" },
  { name: "Sneha Iyer", dept: "IT", score: 87, status: "Shortlist", company: "Flipkart", gradient: "from-amber-500 to-orange-500" },
  { name: "Vikram Singh", dept: "Mech", score: 85, status: "Applied", company: "Tata Motors", gradient: "from-slate-400 to-slate-500" },
];

const statusColors: Record<string, string> = {
  Success: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
  Interview: "bg-blue-500/15 text-blue-400 border-blue-500/20",
  Shortlist: "bg-amber-500/15 text-amber-400 border-amber-500/20",
  Applied: "bg-secondary text-secondary-foreground border-border",
};

export function TopStudents() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="rounded-[2.5rem] border border-border bg-card p-8 shadow-2xl shadow-primary/10"
    >
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-lg font-black text-foreground tracking-tight">Top Performers</h3>
          <p className="text-[13px] font-medium text-muted-foreground mt-1">High-achieving students across departments</p>
        </div>
        <button className="text-[13px] text-primary hover:text-primary/80 font-bold px-4 py-2 rounded-xl hover:bg-primary/10 transition-all">
          Leaderboard
        </button>
      </div>
      <div className="space-y-4">
        {topStudents.map((student, i) => (
          <div
            key={student.name}
            className="flex items-center gap-4 p-4 rounded-[1.5rem] bg-background/50 border border-border hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 group"
          >
            <div className="flex items-center justify-center w-6 h-6 rounded-lg bg-secondary text-[12px] font-black text-muted-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-all">
              {i + 1}
            </div>
            <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${student.gradient} flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform`}>
              <span className="text-[14px] font-black text-white">
                {student.name.split(" ").map((n) => n[0]).join("")}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[15px] font-bold text-foreground truncate group-hover:text-primary transition-colors">
                {student.name}
              </p>
              <p className="text-[12px] font-bold text-muted-foreground uppercase tracking-tight">{student.dept} · <span className="text-primary/70">{student.company}</span></p>
            </div>
            <div className="flex flex-col items-end gap-1.5">
              <div className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                <span className="text-[14px] font-black text-foreground">
                  {student.score}
                </span>
              </div>
              <Badge
                className={`${statusColors[student.status]} border text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-lg shadow-none`}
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
