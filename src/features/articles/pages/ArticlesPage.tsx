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
            />

            <section id="guides" className="section-padding pt-4! lg:pt-8!">
                <div className="container-page">
                    <SectionHeader
                        badge="AI Guidebook"
                        title="Pick the right assistant for your next project"
                        subtitle="Each article breaks down how the model thinks, where it shines, and the prompts that unlock the best results."
                        align="left"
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
                        <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-emerald-200">
                            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-50 mb-4">
                                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                            </div>
                            <h3 className="text-base font-bold text-slate-900 mb-2">Need careful writing</h3>
                            <p className="text-sm text-slate-500 leading-relaxed">
                                Choose Claude for long documents, strategy notes, and tone sensitive messaging.
                            </p>
                        </div>
                        <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-indigo-200">
                            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-50 mb-4">
                                <MessageSquare className="w-5 h-5 text-indigo-600" />
                            </div>
                            <h3 className="text-base font-bold text-slate-900 mb-2">Need quick exploration</h3>
                            <p className="text-sm text-slate-500 leading-relaxed">
                                Choose ChatGPT for brainstorming, code help, and rapid iteration.
                            </p>
                        </div>
                        <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-sky-200">
                            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-sky-50 mb-4">
                                <Sparkles className="w-5 h-5 text-sky-600" />
                            </div>
                            <h3 className="text-base font-bold text-slate-900 mb-2">Need multimodal context</h3>
                            <p className="text-sm text-slate-500 leading-relaxed">
                                Choose Gemini when you are working inside Google Docs, Sheets, or Slides.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
