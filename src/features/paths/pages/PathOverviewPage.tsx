'use client';

import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Layers, CheckCircle2, Play, GitBranch, Target } from "lucide-react";
import * as Icons from "lucide-react";
import { Badge } from "@/shared/ui/badge";
import { PageHeader } from "@/shared/ui/page-header";
import { MilestoneTimeline, TimelineItem } from "@/shared/ui/progress/MilestoneTimeline";
import { ProgressBar } from "@/shared/ui/progress/ProgressBar";
import { useAuth } from "@/shared/context/AuthContext";
import { useUserContext } from "@/shared/context/UserContext";

type PathOverviewPageProps = {
    pathData: any; // Using any for mock data structure
};

export function PathOverviewPage({ pathData }: PathOverviewPageProps) {
    const IconComponent = (Icons[pathData.icon as keyof typeof Icons] as React.ElementType) || Icons.Map;

    const { isAuthenticated } = useAuth();
    const { learningData } = useUserContext();

    const isActive = isAuthenticated && learningData?.activePath?.id === pathData.slug;
    const progressPercentage = isActive ? learningData!.activePath.progress : 0;
    const completedCount = isActive ? learningData!.activePath.completedCourses : 0;

    // Convert curriculum into timeline items
    const timelineItems: TimelineItem[] = pathData.curriculum.map((item: any, index: number) => {
        let status: 'completed' | 'current' | 'locked' = 'locked';
        if (isActive) {
            if (index < completedCount) status = 'completed';
            else if (index === completedCount) status = 'current';
        } else {
            if (index === 0) status = 'current';
        }

        return {
            id: item.courseId,
            title: item.title,
            type: item.type,
            status: status
        };
    });

    return (
        <main className="min-h-screen bg-slate-50/50 pb-20">
            {/* Hero Section */}
            <div className="bg-white border-b border-slate-200/60 pt-32 pb-16 relative overflow-hidden">
                <div className={`absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-${pathData.themeClass.split('-')[1]}-50 to-transparent opacity-50`} />
                
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <Link href="/courses" className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors mb-8">
                        <ArrowRight className="w-4 h-4 rotate-180" /> Back to Catalog
                    </Link>
                    
                    <div className="flex flex-col md:flex-row gap-8 items-start justify-between mb-8">
                        <div className="flex-1">
                            <div className="flex items-center gap-3 mb-4">
                                <div className={`w-16 h-16 rounded-2xl ${pathData.bg} flex items-center justify-center shrink-0`}>
                                    <IconComponent className={`w-8 h-8 ${pathData.color}`} />
                                </div>
                                <div>
                                    <Badge className="bg-indigo-100 text-indigo-700 hover:bg-indigo-200 border-0 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-lg mb-1">
                                        GnanaPath
                                    </Badge>
                                    <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                                        {pathData.title}
                                    </h1>
                                </div>
                            </div>
                            
                            <p className="text-lg text-slate-500 max-w-2xl leading-relaxed">
                                {pathData.description}
                            </p>
                        </div>
                        
                        {/* Action Card */}
                        <div className="w-full md:w-80 bg-white rounded-2xl p-6 border border-slate-200/60 shadow-xl shadow-indigo-500/5 shrink-0">
                            <div className="mb-6">
                                <ProgressBar progress={progressPercentage} showLabel labelPosition="top" colorClass={pathData.themeClass} />
                            </div>
                            <Link href={isActive ? `/paths/${pathData.slug}/resume` : `/paths/${pathData.slug}/start`} className={`w-full py-3.5 ${pathData.themeClass} hover:opacity-90 text-white rounded-xl font-bold transition-all shadow-lg flex items-center justify-center gap-2 group mb-4`}>
                                <Play className="w-4 h-4 fill-current group-hover:scale-110 transition-transform" /> {isActive ? "Resume Path" : "Start Path"}
                            </Link>
                            <div className="flex flex-col gap-3 text-sm font-semibold text-slate-500">
                                <div className="flex items-center justify-between">
                                    <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-slate-400" /> Duration</span>
                                    <span className="text-slate-900">{pathData.duration}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="flex items-center gap-2"><BookOpen className="w-4 h-4 text-slate-400" /> Courses</span>
                                    <span className="text-slate-900">{pathData.coursesCount}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="flex items-center gap-2"><GitBranch className="w-4 h-4 text-slate-400" /> Projects</span>
                                    <span className="text-slate-900">{pathData.projectsCount}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="flex items-center gap-2"><Layers className="w-4 h-4 text-slate-400" /> Level</span>
                                    <span className="text-slate-900">{pathData.level}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Path Content */}
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2">
                    <div className="mb-12">
                        <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                            <Target className="w-6 h-6 text-indigo-500" /> Learning Outcomes
                        </h2>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {pathData.learningOutcomes.map((outcome: string, idx: number) => (
                                <li key={idx} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-200/60 shadow-sm">
                                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                                    <span className="text-sm font-semibold text-slate-700">{outcome}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-6">Path Curriculum</h2>
                        <div className="bg-white rounded-3xl border border-slate-200/60 p-2 sm:p-8 shadow-sm">
                            <MilestoneTimeline items={timelineItems} />
                        </div>
                    </div>
                </div>

                <div className="space-y-8">
                    {/* Placeholder for Related Info or Certificates */}
                    <div className="bg-white rounded-2xl p-6 border border-slate-200/60 shadow-sm">
                        <h3 className="font-bold text-slate-900 mb-2">Earn a Certificate</h3>
                        <p className="text-sm text-slate-500 mb-6 leading-relaxed">
                            Complete all courses and projects in this path to earn the {pathData.title} credential.
                        </p>
                        <div className="w-full aspect-[4/3] bg-slate-100 rounded-xl border border-slate-200 flex items-center justify-center">
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Certificate Preview</span>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
