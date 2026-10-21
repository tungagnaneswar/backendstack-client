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
          <div className="min-h-screen flex items-center justify-center bg-background">
              <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-primary"></div>
          </div>
      );
  }

  return (
    <div className="min-h-screen bg-background text-foreground pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Welcome Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-6">
          <div>
            <h1 className="text-3xl font-black text-foreground tracking-tight mb-2">
              Welcome back, <span className="text-primary">{user.name}</span>
            </h1>
            <p className="text-muted-foreground font-medium">
              You're on a <span className="text-amber-500 font-bold">{data.learningStreak.current} day streak</span>. Keep the momentum going!
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Progress & Current Activity */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Continue Learning */}
            <div className="bg-card rounded-2xl border border-border shadow-xs p-6 sm:p-8 text-card-foreground">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-primary" /> Continue Learning
                    </h2>
                    <Link href="/courses" className="text-sm font-bold text-primary hover:underline">Explore Courses</Link>
                </div>
                
                <div className="flex flex-col sm:flex-row items-center gap-8">
                    <div className="shrink-0 hidden sm:block">
                        <CircularProgress progress={data.enrolledCourses[0]?.progress || 60} size={96} strokeWidth={8} colorClass="text-primary" />
                    </div>
                    <div className="flex-1 w-full">
                        <h3 className="text-2xl font-black text-foreground mb-1.5">{data.enrolledCourses[0]?.title || "Java Collections Framework"}</h3>
                        <p className="text-sm text-muted-foreground font-medium mb-5">{data.enrolledCourses[0]?.progress || 60}% Completed · Last accessed {data.enrolledCourses[0]?.lastAccessed || "recently"}</p>
                        
                        <div className="bg-muted/40 rounded-xl p-4 border border-border flex items-center justify-between">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-0.5">Up Next</p>
                                <p className="text-sm font-bold text-foreground">Exception Handling & Robust Code</p>
                            </div>
                            <Link href="/courses/java" className="px-5 py-2.5 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl text-sm font-semibold shadow-xs transition-all flex items-center gap-2">
                                Resume <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Enrolled Courses */}
            <div>
                <h2 className="text-xl font-bold text-foreground mb-4">Enrolled Courses</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {data.enrolledCourses.map(course => {
                        const Icon = (Icons[course.icon as keyof typeof Icons] as React.ElementType) || Code2;
                        return (
                            <Link key={course.id} href={`/courses/${course.slug}`} className="bg-card rounded-2xl p-5 border border-border shadow-xs hover:border-primary/40 hover:shadow-sm transition-all group text-card-foreground">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className={`w-12 h-12 rounded-xl ${course.iconBg} dark:bg-muted flex items-center justify-center shrink-0`}>
                                        <Icon className={`w-6 h-6 ${course.iconColor}`} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className="font-bold text-foreground line-clamp-1 group-hover:text-primary transition-colors">{course.title}</h4>
                                        <p className="text-xs text-muted-foreground font-medium">Last accessed {course.lastAccessed}</p>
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
          <div className="lg:col-span-4 space-y-6">
            
            {/* Streak Widget */}
            <StreakIndicator currentStreak={data.learningStreak.current} thisWeek={data.learningStreak.thisWeek} />

            {/* Weekly Goal */}
            <div className="bg-card rounded-2xl border border-border shadow-xs p-6 text-card-foreground">
                <div className="flex items-center gap-2 mb-4">
                    <Target className="w-5 h-5 text-primary" />
                    <h3 className="font-bold text-foreground">Weekly Goal</h3>
                </div>
                <ProgressBar progress={data.weeklyGoal.progress} colorClass="bg-emerald-500" />
                <div className="flex justify-between items-center mt-3 text-sm font-semibold">
                    <span className="text-muted-foreground">{data.weeklyGoal.completedHours}h completed</span>
                    <span className="text-foreground">{data.weeklyGoal.targetHours}h target</span>
                </div>
            </div>

            {/* Achievements Snippet */}
            <div className="bg-card rounded-2xl border border-border shadow-xs p-6 text-card-foreground">
                <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-2">
                        <Award className="w-5 h-5 text-amber-500" />
                        <h3 className="font-bold text-foreground">Recent Badges</h3>
                    </div>
                </div>
                <div className="flex flex-wrap gap-2.5">
                    {data.achievements.slice(0, 3).map(badge => {
                        const BadgeIcon = (Icons[badge.icon as keyof typeof Icons] as React.ElementType) || Award;
                        return (
                            <div key={badge.id} className="w-12 h-12 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center text-primary" title={badge.title}>
                                <BadgeIcon className="w-5 h-5" />
                            </div>
                        )
                    })}
                    <Link href="/profile" className="w-12 h-12 bg-muted/40 border border-border border-dashed rounded-xl flex items-center justify-center text-muted-foreground font-bold text-xs cursor-pointer hover:bg-muted transition-colors">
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
