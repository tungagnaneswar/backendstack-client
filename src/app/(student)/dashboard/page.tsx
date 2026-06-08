'use client';

import { motion } from "framer-motion";
import { 
  Zap, 
  Target, 
  Award, 
  BookOpen, 
  Clock, 
  ChevronRight,
  Sparkles,
  Layers,
  Code2,
  Flame,
  ArrowRight
} from "lucide-react";
import Link from "next/link";
import { ProgressBar } from "@/shared/ui/progress/ProgressBar";
import { CircularProgress } from "@/shared/ui/progress/CircularProgress";
import { StreakIndicator } from "@/shared/ui/progress/StreakIndicator";
import { useAuth } from "@/shared/context/AuthContext";
import { useUserContext } from "@/shared/context/UserContext";
import * as Icons from "lucide-react";

export default function StudentDashboard() {
  const { user } = useAuth();
  const { learningData: data, isLoadingData } = useUserContext();

  if (isLoadingData || !data || !user) {
      return (
          <div className="min-h-screen flex items-center justify-center bg-slate-50">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
          </div>
      );
  }

  return (
    <div className="min-h-screen bg-slate-50/50 pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Welcome Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">
              Welcome back, <span className="text-indigo-600">{user.name}</span>
            </h1>
            <p className="text-slate-500 font-medium">
              You're on a <span className="text-amber-500 font-bold">{data.learningStreak.current} day streak</span>. Keep the momentum going!
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Progress & Current Activity */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Active GnanaPath */}
            <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-6 sm:p-8">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-indigo-500" /> Current GnanaPath
                    </h2>
                    <Link href={`/paths/${data.activePath.id}`} className="text-sm font-bold text-indigo-600 hover:text-indigo-700">View Path</Link>
                </div>
                
                <div className="flex flex-col sm:flex-row items-center gap-8">
                    <div className="shrink-0 hidden sm:block">
                        <CircularProgress progress={data.activePath.progress} size={100} strokeWidth={8} colorClass="text-indigo-600" />
                    </div>
                    <div className="flex-1 w-full">
                        <h3 className="text-2xl font-black text-slate-900 mb-2">{data.activePath.title}</h3>
                        <p className="text-sm text-slate-500 font-semibold mb-6">Completed {data.activePath.completedCourses} of {data.activePath.totalCourses} Courses</p>
                        
                        <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex items-center justify-between">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Up Next</p>
                                <p className="text-sm font-bold text-slate-900">{data.activePath.nextCourseTitle}</p>
                            </div>
                            <Link href={`/courses/java-programming`} className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold shadow-md shadow-indigo-500/20 transition-all flex items-center gap-2">
                                Start <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Enrolled Courses */}
            <div>
                <h2 className="text-xl font-bold text-slate-900 mb-4">Enrolled Courses</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {data.enrolledCourses.map(course => {
                        const Icon = (Icons[course.icon as keyof typeof Icons] as React.ElementType) || Code2;
                        return (
                            <Link key={course.id} href={`/courses/${course.slug}`} className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-sm hover:border-indigo-300 hover:shadow-md transition-all group">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className={`w-12 h-12 rounded-xl ${course.iconBg} flex items-center justify-center shrink-0`}>
                                        <Icon className={`w-6 h-6 ${course.iconColor}`} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className="font-bold text-slate-900 line-clamp-1 group-hover:text-indigo-600 transition-colors">{course.title}</h4>
                                        <p className="text-xs text-slate-500 font-medium">Last accessed {course.lastAccessed}</p>
                                    </div>
                                </div>
                                <ProgressBar progress={course.progress} showLabel labelPosition="bottom" />
                            </Link>
                        );
                    })}
                </div>
            </div>

          </div>

          {/* Right Column: Streaks, Goals & Achievements */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Streak Widget */}
            <StreakIndicator currentStreak={data.learningStreak.current} thisWeek={data.learningStreak.thisWeek} />

            {/* Weekly Goal */}
            <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-6">
                <div className="flex items-center gap-2 mb-4">
                    <Target className="w-5 h-5 text-indigo-500" />
                    <h3 className="font-bold text-slate-900">Weekly Goal</h3>
                </div>
                <ProgressBar progress={data.weeklyGoal.progress} colorClass="bg-emerald-500" />
                <div className="flex justify-between items-center mt-3 text-sm font-semibold">
                    <span className="text-slate-500">{data.weeklyGoal.completedHours}h completed</span>
                    <span className="text-slate-900">{data.weeklyGoal.targetHours}h target</span>
                </div>
            </div>

            {/* Achievements Snippet */}
            <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-6">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                        <Award className="w-5 h-5 text-amber-500" />
                        <h3 className="font-bold text-slate-900">Recent Badges</h3>
                    </div>
                </div>
                <div className="flex flex-wrap gap-3">
                    {data.achievements.slice(0, 3).map(badge => {
                        const BadgeIcon = (Icons[badge.icon as keyof typeof Icons] as React.ElementType) || Award;
                        return (
                            <div key={badge.id} className="w-14 h-14 bg-indigo-50 border border-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600" title={badge.title}>
                                <BadgeIcon className="w-6 h-6" />
                            </div>
                        )
                    })}
                    <Link href="/profile" className="w-14 h-14 bg-slate-50 border border-slate-200 border-dashed rounded-2xl flex items-center justify-center text-slate-400 font-bold text-xs cursor-pointer hover:bg-slate-100 transition-colors">
                        +{data.achievements.length > 3 ? data.achievements.length - 3 : 'More'}
                    </Link>
                </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
