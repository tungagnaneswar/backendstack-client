"use client";

import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { PlacementChart, DepartmentChart } from "@/components/dashboard/charts";
import { RecentActivity, TopStudents } from "@/components/dashboard/activity";
import { Bell, Calendar, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-neutral-50/80">
      <DashboardSidebar />

      <main className="flex-1 min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-40 h-16 bg-white/80 backdrop-blur-xl border-b border-neutral-200/60 flex items-center justify-between px-6 lg:px-8">
          <div>
            <h1 className="text-[17px] font-semibold text-neutral-900">
              Dashboard
            </h1>
            <p className="text-[12px] text-neutral-400">
              Welcome back, Admin. Here&apos;s your overview.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              className="h-9 rounded-xl text-[13px] font-medium border-neutral-200 text-neutral-600 hidden sm:flex"
            >
              <Calendar className="w-3.5 h-3.5 mr-1.5" />
              Apr 2026
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-9 rounded-xl text-[13px] font-medium border-neutral-200 text-neutral-600 hidden sm:flex"
            >
              <Download className="w-3.5 h-3.5 mr-1.5" />
              Export
            </Button>
            <button className="relative w-9 h-9 rounded-xl border border-neutral-200 flex items-center justify-center hover:bg-neutral-50 transition-colors">
              <Bell className="w-4 h-4 text-neutral-500" />
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
                3
              </span>
            </button>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-6 lg:p-8 space-y-6">
          {/* Stats */}
          <StatsCards />

          {/* Charts Row */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <PlacementChart />
            <DepartmentChart />
          </div>

          {/* Activity + Students */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <RecentActivity />
            <TopStudents />
          </div>

          {/* Quick Skills Overview */}
          <div className="rounded-2xl border border-neutral-200/60 bg-white p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-[15px] font-semibold text-neutral-900">
                  Skill Readiness Overview
                </h3>
                <p className="text-[12px] text-neutral-400 mt-0.5">
                  Average scores across key assessment areas
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { skill: "Aptitude", score: 74, color: "bg-blue-500" },
                { skill: "DSA", score: 68, color: "bg-violet-500" },
                { skill: "Communication", score: 82, color: "bg-emerald-500" },
                { skill: "Technical", score: 71, color: "bg-amber-500" },
                { skill: "Resume", score: 85, color: "bg-rose-500" },
                { skill: "Mock Interview", score: 63, color: "bg-cyan-500" },
              ].map((item) => (
                <div
                  key={item.skill}
                  className="text-center p-4 rounded-xl bg-neutral-50 border border-neutral-100"
                >
                  <div className="relative w-16 h-16 mx-auto mb-3">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="#f5f5f5"
                        strokeWidth="3"
                      />
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeDasharray={`${item.score}, 100`}
                        className={item.color.replace("bg-", "text-")}
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-[14px] font-bold text-neutral-800">
                      {item.score}
                    </span>
                  </div>
                  <p className="text-[12px] font-medium text-neutral-600">
                    {item.skill}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
