"use client";

import { useProgress } from "@/shared/hooks/useProgress";
import { motion } from "framer-motion";
import { 
  Zap, 
  Target, 
  Award, 
  BookOpen, 
  Clock, 
  TrendingUp, 
  ChevronRight,
  Sparkles,
  Layers,
  GraduationCap
} from "lucide-react";
import { Button } from "@/shared/ui/button";
import Link from "next/link";
import { Progress } from "@/shared/ui/progress";

export default function StudentDashboard() {
  const { progress, isLoaded } = useProgress();

  if (!isLoaded) return null;

  const level = Math.floor(progress.xp / 500) + 1;
  const xpInCurrentLevel = progress.xp % 500;
  const progressToNextLevel = (xpInCurrentLevel / 500) * 100;

  return (
    <div className="min-h-screen bg-[#fafafa] pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Welcome Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">
              Welcome back, <span className="text-indigo-600">Scholar</span>
            </h1>
            <p className="text-slate-500 font-medium">
              You're on a <span className="text-amber-500 font-bold">{progress.streak} day streak</span>. Keep the momentum going!
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-500">
                <Zap className="w-6 h-6 fill-current" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Current Streak</p>
                <p className="text-xl font-black text-slate-900">{progress.streak} Days</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Progress & Level */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Level Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-2xl shadow-indigo-500/20"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-amber-300" />
                    </div>
                    <div>
                      <p className="text-indigo-100 text-[13px] font-bold uppercase tracking-widest">Global Rank</p>
                      <p className="text-xl font-black">Level {level} Architect</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-indigo-100 text-[13px] font-bold uppercase tracking-widest">Total XP</p>
                    <p className="text-xl font-black">{progress.xp} XP</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between text-sm font-bold">
                    <span>Progress to Level {level + 1}</span>
                    <span>{xpInCurrentLevel} / 500 XP</span>
                  </div>
                  <Progress value={progressToNextLevel} className="h-3 bg-white/20" indicatorClassName="bg-amber-400" />
                </div>
              </div>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { label: "Lessons Finished", value: progress.completedLessons.length, icon: BookOpen, color: "text-blue-500", bg: "bg-blue-50" },
                { label: "Hours Learned", value: Math.floor(progress.completedLessons.length * 0.5), icon: Clock, color: "text-emerald-500", bg: "bg-emerald-50" },
                { label: "Skills Unlocked", value: Math.floor(progress.completedLessons.length / 4), icon: Target, color: "text-violet-500", bg: "bg-violet-50" },
              ].map((stat, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                  <div className={`w-12 h-12 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center mb-4`}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <p className="text-3xl font-black text-slate-900">{stat.value}</p>
                  <p className="text-[13px] font-bold text-slate-400 uppercase tracking-wider mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Recent Activity / Continue Learning */}
            <div className="bg-white rounded-[2rem] border border-slate-200 overflow-hidden">
               <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                  <h3 className="text-xl font-black text-slate-900 tracking-tight">Continue Learning</h3>
                  <Link href="/articles" className="text-indigo-600 text-sm font-bold hover:underline">View All</Link>
               </div>
               <div className="p-6">
                  <div className="flex flex-col gap-4">
                     <div className="flex items-center justify-between p-4 rounded-2xl border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/30 transition-all group cursor-pointer">
                        <div className="flex items-center gap-4">
                           <div className="w-14 h-14 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
                              <Layers className="w-7 h-7" />
                           </div>
                           <div>
                              <p className="text-[11px] font-black text-orange-600 uppercase tracking-widest mb-0.5">Java Programming</p>
                              <h4 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">Lesson 4: Multithreading</h4>
                           </div>
                        </div>
                        <Button size="sm" className="rounded-xl bg-indigo-600 hover:bg-indigo-700 h-9 px-4">
                           Resume
                           <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                     </div>
                  </div>
               </div>
            </div>

          </div>

          {/* Right Column: Achievements & Badges */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white rounded-[2rem] border border-slate-200 p-8">
              <div className="flex items-center gap-3 mb-8">
                <Award className="w-6 h-6 text-amber-500" />
                <h3 className="text-xl font-black text-slate-900 tracking-tight">Achievements</h3>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                {[
                  { name: "Fast Learner", earned: true, icon: Zap },
                  { name: "Streak King", earned: progress.streak >= 5, icon: TrendingUp },
                  { name: "Code Ninja", earned: progress.completedLessons.length >= 10, icon: Target },
                  { name: "Scholar", earned: level >= 2, icon: GraduationCap },
                ].map((badge, i) => (
                  <div key={i} className={`flex flex-col items-center text-center p-4 rounded-2xl border ${badge.earned ? 'bg-indigo-50/50 border-indigo-100' : 'bg-slate-50 border-slate-100 grayscale opacity-40'}`}>
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${badge.earned ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-400'}`}>
                      <badge.icon className="w-6 h-6" />
                    </div>
                    <p className="text-[12px] font-bold text-slate-900 leading-tight">{badge.name}</p>
                  </div>
                ))}
              </div>

              <Button variant="ghost" className="w-full mt-8 text-indigo-600 font-bold hover:bg-indigo-50">
                View All Badges
              </Button>
            </div>

            {/* Quick Actions */}
            <div className="bg-slate-900 rounded-[2rem] p-8 text-white">
              <h3 className="text-xl font-black mb-6 tracking-tight">Quick Actions</h3>
              <div className="space-y-3">
                <Link href="/resume-builder" className="flex items-center justify-between p-4 rounded-xl bg-white/10 hover:bg-white/20 transition-colors">
                  <span className="font-bold">Update Resume</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
                <Link href="/quizzes" className="flex items-center justify-between p-4 rounded-xl bg-white/10 hover:bg-white/20 transition-colors">
                  <span className="font-bold">Take a Quiz</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

