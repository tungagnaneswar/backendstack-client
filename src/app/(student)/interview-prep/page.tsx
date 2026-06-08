'use client';

import { 
    BrainCircuit, 
    Play, 
    TrendingUp, 
    Target, 
    Code2, 
    CheckCircle2, 
    Calendar,
    ArrowRight
} from "lucide-react";
import { mockInterviewData } from "@/data/mock/interview";
import { ProgressBar } from "@/shared/ui/progress/ProgressBar";
import * as Icons from "lucide-react";
import Link from "next/link";

export default function InterviewPrepPage() {
    const data = mockInterviewData;

    return (
        <div className="min-h-screen bg-slate-50/50 pt-24 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Header */}
                <div className="mb-10">
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">
                        Interview Preparation Hub
                    </h1>
                    <p className="text-slate-500 font-medium">
                        Master technical interviews with AI-driven mock sessions and curated question banks.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    
                    {/* Left Column: Main Actions & Categories */}
                    <div className="lg:col-span-8 space-y-8">
                        
                        {/* Primary Action: Mock Interview */}
                        <div className="bg-gradient-to-br from-violet-600 to-indigo-700 rounded-3xl p-8 sm:p-10 text-white relative overflow-hidden shadow-xl shadow-indigo-500/10">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl" />
                            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-8">
                                <div>
                                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                                        <BrainCircuit className="w-4 h-4 text-amber-300" /> Powered by Jnani AI
                                    </div>
                                    <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">AI Mock Interview</h2>
                                    <p className="text-indigo-100 max-w-md mb-6 leading-relaxed">
                                        Simulate a real technical interview. Get real-time behavioral and technical feedback from our AI interviewer.
                                    </p>
                                    <Link href="/mock-interview" className="px-6 py-3 bg-white text-indigo-700 hover:bg-slate-50 rounded-xl font-bold shadow-lg transition-colors flex items-center gap-2 group w-fit">
                                        <Play className="w-4 h-4 fill-current group-hover:scale-110 transition-transform" /> Start New Session
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Question Banks */}
                        <div>
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-xl font-bold text-slate-900">Topic Banks</h3>
                                <button className="text-sm font-bold text-indigo-600 hover:text-indigo-700">View All</button>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {data.categories.map(cat => {
                                    const Icon = (Icons[cat.icon as keyof typeof Icons] as React.ElementType) || Code2;
                                    return (
                                        <div key={cat.id} className="bg-white rounded-2xl p-6 border border-slate-200/60 shadow-sm hover:border-indigo-300 hover:shadow-md transition-all cursor-pointer group">
                                            <div className="flex items-center gap-4 mb-4">
                                                <div className={`w-12 h-12 rounded-xl ${cat.bg} flex items-center justify-center shrink-0`}>
                                                    <Icon className={`w-6 h-6 ${cat.color}`} />
                                                </div>
                                                <div className="flex-1">
                                                    <h4 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{cat.title}</h4>
                                                    <p className="text-xs font-semibold text-slate-500">{cat.questionCount} Questions</p>
                                                </div>
                                            </div>
                                            <ProgressBar progress={cat.progress} showLabel labelPosition="bottom" />
                                        </div>
                                    )
                                })}
                            </div>
                        </div>

                        {/* Recent Feedback */}
                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-4">Recent AI Feedback</h3>
                            <div className="space-y-4">
                                {data.recentInterviews.map(interview => (
                                    <div key={interview.id} className="bg-white rounded-2xl p-6 border border-slate-200/60 shadow-sm">
                                        <div className="flex items-start justify-between mb-4">
                                            <div>
                                                <h4 className="font-bold text-slate-900">{interview.role}</h4>
                                                <p className="text-sm text-slate-500 flex items-center gap-1 mt-1">
                                                    <Calendar className="w-3.5 h-3.5" /> {interview.date}
                                                </p>
                                            </div>
                                            <div className="flex flex-col items-end">
                                                <span className={`text-xl font-black ${interview.score >= 80 ? 'text-emerald-500' : 'text-amber-500'}`}>
                                                    {interview.score}/100
                                                </span>
                                                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Score</span>
                                            </div>
                                        </div>
                                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                                            <p className="text-sm text-slate-700 flex items-start gap-2">
                                                <BrainCircuit className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                                                {interview.feedback}
                                            </p>
                                        </div>
                                        <div className="mt-4 flex justify-end">
                                            <button className="text-sm font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
                                                View Detailed Report <ArrowRight className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>

                    {/* Right Column: Stats & Schedule */}
                    <div className="lg:col-span-4 space-y-8">
                        
                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm flex flex-col items-center text-center">
                                <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 mb-3">
                                    <Target className="w-5 h-5" />
                                </div>
                                <span className="text-2xl font-black text-slate-900">{data.stats.totalMockInterviews}</span>
                                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Mocks Done</span>
                            </div>
                            <div className="bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm flex flex-col items-center text-center">
                                <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 mb-3">
                                    <TrendingUp className="w-5 h-5" />
                                </div>
                                <span className="text-2xl font-black text-slate-900">{data.stats.averageScore}%</span>
                                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Avg Score</span>
                            </div>
                            <div className="bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm flex flex-col items-center text-center col-span-2">
                                <div className="flex items-center gap-2 mb-2">
                                    <Code2 className="w-5 h-5 text-pink-500" />
                                    <span className="text-2xl font-black text-slate-900">{data.stats.questionsSolved}</span>
                                </div>
                                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Questions Solved</span>
                            </div>
                        </div>

                        {/* Upcoming */}
                        <div className="bg-white rounded-2xl p-6 border border-slate-200/60 shadow-sm">
                            <h3 className="font-bold text-slate-900 mb-4">Upcoming Schedule</h3>
                            {data.upcomingSessions.map(session => (
                                <div key={session.id} className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center shrink-0">
                                        <Calendar className="w-5 h-5 text-indigo-600" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900">{session.title}</h4>
                                        <p className="text-xs font-semibold text-slate-500 mb-2">{session.topic}</p>
                                        <span className="inline-flex items-center px-2 py-1 rounded bg-indigo-50 text-indigo-700 text-[10px] font-black uppercase tracking-widest">
                                            {session.scheduledFor}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}
