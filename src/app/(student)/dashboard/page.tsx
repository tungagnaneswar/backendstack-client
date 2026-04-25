"use client";

import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { Bell, Search, PlayCircle, CheckCircle2, BookOpen, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { getAllArticles } from "@/content/articles";

export default function StudentDashboardPage() {
  const articles = getAllArticles();
  
  // Mock data for enrolled/in-progress content
  const inProgress = articles.slice(0, 2);
  
  // Group rest by category
  const categories = Array.from(new Set(articles.map(a => a.category)));

  return (
    <div className="flex min-h-screen bg-indigo-50/30">
      <DashboardSidebar />

      <main className="flex-1 min-w-0 pb-12">
        {/* Top Bar */}
        <header className="sticky top-0 z-40 h-20 bg-white/80 backdrop-blur-xl border-b border-indigo-100/60 flex items-center justify-between px-6 lg:px-10">
          <div className="hidden md:block flex-1 max-w-md">
            <div className="relative group">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
              <Input 
                placeholder="Search courses, articles..." 
                className="h-11 pl-10 rounded-2xl border-slate-200 focus:border-indigo-400 focus:ring-indigo-100 bg-slate-50/50 text-[14px]"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 mr-4 lg:mr-8">
              <div className="text-right hidden sm:block">
                <h1 className="text-[15px] font-bold text-slate-900 leading-none mb-1">
                  Learning Hub
                </h1>
                <p className="text-[11px] font-bold text-indigo-500 uppercase tracking-widest">
                  Student Portal
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button className="relative w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center hover:bg-indigo-50 hover:border-indigo-200 transition-all shadow-sm group">
                <Bell className="w-4.5 h-4.5 text-slate-500 group-hover:text-indigo-600 transition-colors" />
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-rose-500 text-white text-[10px] font-black flex items-center justify-center border-2 border-white shadow-lg">
                  2
                </span>
              </button>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-6 lg:p-10 max-w-6xl mx-auto space-y-12">
          
          {/* Welcome Banner */}
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-indigo-900 to-violet-900 p-8 lg:p-12 text-white shadow-2xl shadow-indigo-900/20">
            <div className="relative z-10 max-w-2xl">
              <h2 className="text-3xl lg:text-4xl font-black tracking-tight mb-4">
                Welcome back, Student! 👋
              </h2>
              <p className="text-indigo-100/80 text-lg leading-relaxed mb-8">
                You have 2 courses in progress. Complete them to earn your certificates and build your resume.
              </p>
              <Link href={`/learn/${inProgress[0]?.slug}`}>
                <Button className="h-12 px-6 rounded-xl bg-white text-indigo-900 hover:bg-indigo-50 font-bold text-[15px] shadow-xl shadow-white/10">
                  Continue Learning
                </Button>
              </Link>
            </div>
            
            {/* Decorative background circles */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
            <div className="absolute bottom-0 right-20 -mb-20 w-72 h-72 rounded-full bg-violet-500/20 blur-3xl" />
          </div>

          {/* Enrolled / In Progress */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-black text-slate-900 tracking-tight">
                Currently Enrolled
              </h3>
              <Button variant="ghost" className="text-indigo-600 font-bold hover:bg-indigo-50 rounded-xl">
                View All
              </Button>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {inProgress.map((article, i) => (
                <div key={article.slug} className="flex flex-col bg-white rounded-3xl border border-slate-200/60 p-6 shadow-xl shadow-slate-200/20 hover:border-indigo-200 transition-colors">
                  <div className="flex items-start gap-5">
                    <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center flex-shrink-0">
                      <PlayCircle className="w-7 h-7 text-indigo-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-[11px] font-bold text-indigo-500 uppercase tracking-widest mb-1 block">
                        {article.category}
                      </span>
                      <h4 className="text-lg font-bold text-slate-900 leading-tight mb-2 truncate">
                        {article.title}
                      </h4>
                      
                      {/* Progress Bar */}
                      <div className="mt-4">
                        <div className="flex justify-between text-[13px] font-bold mb-2">
                          <span className="text-slate-500">Progress</span>
                          <span className="text-indigo-600">{i === 0 ? "65%" : "30%"}</span>
                        </div>
                        <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full"
                            style={{ width: i === 0 ? "65%" : "30%" }}
                          />
                        </div>
                      </div>
                      
                      <div className="mt-6 flex gap-3">
                        <Link href={`/learn/${article.slug}`} className="flex-1">
                          <Button className="w-full h-10 rounded-xl bg-indigo-50 text-indigo-700 hover:bg-indigo-100 font-bold shadow-none">
                            Resume
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Explore by Category */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-black text-slate-900 tracking-tight">
                Explore Content by Category
              </h3>
            </div>
            
            <div className="space-y-12">
              {categories.map((category) => {
                const categoryArticles = articles.filter(a => a.category === category);
                return (
                  <div key={category}>
                    <h4 className="text-lg font-bold text-slate-700 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
                      <div className="w-2 h-6 rounded-full bg-indigo-500" />
                      {category}
                      <span className="text-sm font-medium text-slate-400 ml-2">
                        ({categoryArticles.length} items)
                      </span>
                    </h4>
                    
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {categoryArticles.map((article) => (
                        <Link 
                          key={article.slug} 
                          href={`/learn/${article.slug}`}
                          className="group flex flex-col bg-white rounded-3xl border border-slate-200/60 p-6 shadow-lg shadow-slate-200/10 hover:shadow-xl hover:shadow-indigo-500/10 hover:border-indigo-200 transition-all hover:-translate-y-1"
                        >
                          <h5 className="text-[17px] font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors line-clamp-2">
                            {article.title}
                          </h5>
                          <p className="text-[14px] text-slate-500 line-clamp-2 mb-6 flex-1">
                            {article.description}
                          </p>
                          
                          <div className="flex items-center justify-between mt-auto">
                            <div className="flex items-center gap-3 text-[12px] font-bold text-slate-400">
                              <span className="flex items-center gap-1.5">
                                <Clock className="w-3.5 h-3.5" />
                                {article.readTime}
                              </span>
                              <span className="flex items-center gap-1.5">
                                <BookOpen className="w-3.5 h-3.5" />
                                {article.sections.length} topics
                              </span>
                            </div>
                            <div className="flex items-center gap-1 text-[13px] font-bold text-indigo-600 group-hover:text-indigo-700">
                              Enroll <CheckCircle2 className="w-3.5 h-3.5 ml-0.5" />
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
