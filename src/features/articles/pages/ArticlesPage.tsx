import Link from "next/link";
import { Sparkles, MessageSquare, ShieldCheck } from "lucide-react";
import { getArticles } from "@/data/content/articles";
import { PageHeader } from "@/shared/ui/page-header";
import { SectionHeader } from "@/shared/ui/section-header";
import { GradientText } from "@/shared/ui/gradient-text";
import { EmptyState } from "@/shared/ui/empty-state";
import { buttonVariants } from "@/shared/ui/button";
import { ArticleListing } from "@/features/articles/components/ArticleListing";

export function ArticlesPage() {
    const articles = getArticles();

    return (
        <main className="min-h-screen bg-white">
            <PageHeader
                badge={{ icon: Sparkles, text: `${articles.length} AI Guides` }}
                title={
                    <>
                        AI assistants <GradientText>explained</GradientText>
                    </>
                }
                subtitle="Readable guides for Claude, Gemini, and ChatGPT. Learn the strengths, limitations, and best workflows in minutes."
                actions={
                    <div className="flex flex-wrap gap-3">
                        <Link href="#guides" className={buttonVariants({ size: "lg" })}>
                            Browse guides
                        </Link>
                        <Link
                            href="/contact"
                            className={buttonVariants({ size: "lg", variant: "outline" })}
                        >
                            Ask for a recommendation
                        </Link>
                    </div>
                }
                rightContent={
                    <div className="relative w-full h-[300px] lg:h-[400px] flex items-center justify-center">
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-48 h-48 sm:w-64 sm:h-64 bg-indigo-400/20 rounded-full blur-3xl"></div>
                        </div>
                        
                        <div className="absolute top-4 sm:top-12 right-4 sm:right-12 w-24 h-24 sm:w-32 sm:h-32 bg-white/80 backdrop-blur-xl border border-indigo-100 rounded-2xl shadow-xl shadow-indigo-900/5 flex flex-col items-center justify-center rotate-6 hover:rotate-0 transition-transform duration-500 cursor-default">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-indigo-50 rounded-xl flex items-center justify-center mb-2">
                                <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-600" />
                            </div>
                            <span className="text-[10px] sm:text-xs font-bold text-slate-700 uppercase tracking-wider">Claude</span>
                        </div>
                        
                        <div className="absolute bottom-4 sm:bottom-12 left-4 sm:left-12 w-28 h-28 sm:w-36 sm:h-36 bg-white/80 backdrop-blur-xl border border-emerald-100 rounded-2xl shadow-xl shadow-emerald-900/5 flex flex-col items-center justify-center -rotate-6 hover:rotate-0 transition-transform duration-500 cursor-default z-10">
                            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-emerald-50 rounded-xl flex items-center justify-center mb-2">
                                <MessageSquare className="w-6 h-6 sm:w-7 sm:h-7 text-emerald-600" />
                            </div>
                            <span className="text-[10px] sm:text-xs font-bold text-slate-700 uppercase tracking-wider">ChatGPT</span>
                        </div>
                        
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 sm:w-40 sm:h-40 bg-white/90 backdrop-blur-2xl border border-sky-100 rounded-3xl shadow-2xl shadow-sky-900/10 flex flex-col items-center justify-center z-20 hover:scale-105 transition-transform duration-500 cursor-default">
                            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-sky-50 rounded-2xl flex items-center justify-center mb-3">
                                <Sparkles className="w-7 h-7 sm:w-8 sm:h-8 text-sky-600" />
                            </div>
                            <span className="text-xs sm:text-sm font-bold text-slate-800 uppercase tracking-wider">Gemini</span>
                        </div>
                    </div>
                }
            />

            <section id="guides" className="section-padding pt-4! lg:pt-8!">
                <div className="container-page">
                    <SectionHeader
                        badge="AI Guidebook"
                        title="Pick the right assistant for your next project"
                        subtitle="Each article breaks down how the model thinks, where it shines, and the prompts that unlock the best results."
                        align="center"
                    />

                    {articles.length > 0 ? (
                        <ArticleListing articles={articles} />
                    ) : (
                        <EmptyState
                            icon={MessageSquare}
                            title="Guides are on the way"
                            description="We are building clear, practical write ups for every AI assistant."
                        />
                    )}
                </div>
            </section>

            <section className="section-padding bg-slate-50">
                <div className="container-page">
                    <SectionHeader
                        badge="Decision helper"
                        title="How to choose in 60 seconds"
                        subtitle="Use these quick signals when you are unsure which AI to open."
                    />

                    <div className="grid gap-5 md:grid-cols-3">
                        <div className="group relative rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-emerald-200 overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/0 to-emerald-50/0 group-hover:from-emerald-50/50 group-hover:to-transparent transition-colors duration-500" />
                            <div className="relative">
                                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-50 mb-5 group-hover:scale-110 group-hover:bg-emerald-100 transition-all duration-300">
                                    <ShieldCheck className="w-6 h-6 text-emerald-600" />
                                </div>
                                <h3 className="text-[17px] font-extrabold text-slate-900 mb-2.5 group-hover:text-emerald-800 transition-colors duration-300">Need careful writing</h3>
                                <p className="text-[14px] text-slate-500 leading-relaxed group-hover:text-slate-600 transition-colors duration-300">
                                    Choose Claude for long documents, strategy notes, and tone sensitive messaging.
                                </p>
                            </div>
                        </div>
                        <div className="group relative rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-indigo-200 overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/0 to-indigo-50/0 group-hover:from-indigo-50/50 group-hover:to-transparent transition-colors duration-500" />
                            <div className="relative">
                                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-50 mb-5 group-hover:scale-110 group-hover:bg-indigo-100 transition-all duration-300">
                                    <MessageSquare className="w-6 h-6 text-indigo-600" />
                                </div>
                                <h3 className="text-[17px] font-extrabold text-slate-900 mb-2.5 group-hover:text-indigo-800 transition-colors duration-300">Need quick exploration</h3>
                                <p className="text-[14px] text-slate-500 leading-relaxed group-hover:text-slate-600 transition-colors duration-300">
                                    Choose ChatGPT for brainstorming, code help, and rapid iteration.
                                </p>
                            </div>
                        </div>
                        <div className="group relative rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-sky-200 overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-sky-50/0 to-sky-50/0 group-hover:from-sky-50/50 group-hover:to-transparent transition-colors duration-500" />
                            <div className="relative">
                                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-sky-50 mb-5 group-hover:scale-110 group-hover:bg-sky-100 transition-all duration-300">
                                    <Sparkles className="w-6 h-6 text-sky-600" />
                                </div>
                                <h3 className="text-[17px] font-extrabold text-slate-900 mb-2.5 group-hover:text-sky-800 transition-colors duration-300">Need multimodal context</h3>
                                <p className="text-[14px] text-slate-500 leading-relaxed group-hover:text-slate-600 transition-colors duration-300">
                                    Choose Gemini when you are working inside Google Docs, Sheets, or Slides.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
