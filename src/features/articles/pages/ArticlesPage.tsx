'use client';

import { useState, useMemo } from "react";
import Link from "next/link";
import { Sparkles, MessageSquare, ShieldCheck, ArrowRight, Search, CheckCircle2, Compass, Zap } from "lucide-react";
import { getArticles } from "@/data/content/articles";
import { ArticleCard } from "@/features/articles/components/ArticleCard";
import { EmptyState } from "@/shared/ui/empty-state";
import { Input } from "@/shared/ui/input";

export function ArticlesPage() {
    const allArticles = useMemo(() => getArticles(), []);
    const [selectedCategory, setSelectedCategory] = useState<string>("All");
    const [searchQuery, setSearchQuery] = useState<string>("");

    const filteredArticles = useMemo(() => {
        return allArticles.filter((article) => {
            const matchesCategory =
                selectedCategory === "All" ||
                (selectedCategory === "Claude" && article.slug === "claude-ai") ||
                (selectedCategory === "ChatGPT" && article.slug === "chatgpt") ||
                (selectedCategory === "Gemini" && article.slug === "gemini-ai");

            const q = searchQuery.toLowerCase().trim();
            const matchesSearch =
                !q ||
                article.title.toLowerCase().includes(q) ||
                article.excerpt.toLowerCase().includes(q) ||
                article.tags.some((t) => t.toLowerCase().includes(q));

            return matchesCategory && matchesSearch;
        });
    }, [allArticles, selectedCategory, searchQuery]);

    return (
        <main className="min-h-screen bg-background text-foreground">
            {/* ── Hero ──────────────────────────────────────────────────────── */}
            <section className="pt-20 md:pt-24 pb-10 md:pb-12 relative overflow-hidden">
                {/* Ambient glow matching design system */}
                <div className="pointer-events-none absolute inset-0 -z-10">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary/10 rounded-full blur-[140px]" />
                </div>

                <div className="container-page max-w-4xl mx-auto text-center">
                    {/* Platform feature badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-[13px] font-semibold text-primary mb-6 shadow-xs">
                        <Sparkles className="w-3.5 h-3.5 text-primary" />
                        <span>Engineering Field-Guides · 100% Free · Tested on Real Code</span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black text-foreground tracking-tight leading-[1.12] mb-6">
                        AI assistants,{' '}
                        <span className="gradient-text">
                            field-tested & explained.
                        </span>
                    </h1>

                    <p className="text-base md:text-lg text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto font-normal">
                        Unbiased, deep technical breakdowns of Claude, ChatGPT, and Gemini. Master each model's internal reasoning, token dynamics, and production workflows.
                    </p>

                    {/* CTAs */}
                    <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
                        <button
                            onClick={() => document.getElementById('guides')?.scrollIntoView({ behavior: 'smooth' })}
                            className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl font-bold text-[14px] shadow-sm transition-all duration-150 hover:-translate-y-0.5"
                        >
                            Browse All Guides <ArrowRight className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => document.getElementById('decision-matrix')?.scrollIntoView({ behavior: 'smooth' })}
                            className="inline-flex items-center gap-2 px-6 py-3 bg-card border border-border hover:border-primary/40 hover:bg-muted text-foreground rounded-xl font-semibold text-[14px] transition-all duration-150"
                        >
                            60-Sec Decision Matrix
                        </button>
                    </div>

                    {/* Key Highlights */}
                    <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-[13px] text-muted-foreground pt-6 border-t border-border/60">
                        <span className="flex items-center gap-2 font-medium">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                            Deep Technical Analysis
                        </span>
                        <span className="flex items-center gap-2 font-medium">
                            <Zap className="w-4 h-4 text-amber-500 shrink-0" />
                            Production Prompt Patterns
                        </span>
                        <span className="flex items-center gap-2 font-medium">
                            <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                            Zero Sponsored Bias
                        </span>
                    </div>
                </div>
            </section>

            {/* ── Guides Catalog ────────────────────────────────────────────── */}
            <section id="guides" className="section-padding pt-4! lg:pt-6! pb-14">
                <div className="container-page">
                    {/* Controls Bar: Model Category Filter + Search */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 pb-5 border-b border-border">
                        <div className="flex flex-wrap items-center gap-2">
                            {[
                                { key: "All", label: `All Guides (${allArticles.length})` },
                                { key: "Claude", label: "Claude (Anthropic)" },
                                { key: "ChatGPT", label: "ChatGPT (OpenAI)" },
                                { key: "Gemini", label: "Gemini (Google)" },
                            ].map((tab) => (
                                <button
                                    key={tab.key}
                                    onClick={() => setSelectedCategory(tab.key)}
                                    className={`px-4 py-2 rounded-xl text-[13px] font-semibold transition-all duration-150 ${
                                        selectedCategory === tab.key
                                            ? "bg-primary text-primary-foreground shadow-xs"
                                            : "bg-card text-muted-foreground border border-border hover:bg-muted hover:text-foreground"
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        {/* Search input */}
                        <div className="relative flex items-center bg-card border border-border rounded-xl hover:border-primary/40 transition-colors focus-within:border-primary focus-within:ring-1 focus-within:ring-primary/30 w-full sm:w-64">
                            <Search className="absolute left-3 w-4 h-4 text-muted-foreground pointer-events-none" />
                            <Input
                                type="text"
                                placeholder="Search guides…"
                                className="border-0 shadow-none focus-visible:ring-0 pl-9 pr-3 py-2 h-auto text-[13px] rounded-xl bg-transparent w-full"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                aria-label="Search guides"
                            />
                        </div>
                    </div>

                    {/* Guides Grid */}
                    {filteredArticles.length > 0 ? (
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {filteredArticles.map((article) => (
                                <ArticleCard key={article.slug} article={article} />
                            ))}
                        </div>
                    ) : (
                        <div className="py-12 text-center">
                            <EmptyState
                                icon={MessageSquare}
                                title="No matching guides found"
                                description="Try adjusting your search query or reset your model filter."
                            />
                            <button
                                onClick={() => {
                                    setSelectedCategory("All");
                                    setSearchQuery("");
                                }}
                                className="mt-4 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold"
                            >
                                Reset Filters
                            </button>
                        </div>
                    )}
                </div>
            </section>

            {/* ── Decision Matrix Section ───────────────────────────────────── */}
            <section id="decision-matrix" className="section-padding bg-muted/20 border-t border-border">
                <div className="container-page max-w-5xl">
                    <div className="text-center max-w-2xl mx-auto mb-10">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-[11px] font-bold uppercase tracking-wider text-primary mb-3">
                            <Compass className="w-3.5 h-3.5" /> Decision Helper
                        </span>
                        <h2 className="text-3xl font-extrabold text-foreground tracking-tight">How to choose in 60 seconds</h2>
                        <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                            Unsure which model to open for your current task? Use these field-tested heuristics.
                        </p>
                    </div>

                    <div className="grid gap-5 md:grid-cols-3">
                        {/* Claude Card */}
                        <Link
                            href="/articles/claude-ai"
                            className="group rounded-2xl border border-border bg-card p-6 shadow-xs hover:border-amber-500/40 hover:shadow-md transition-all duration-200 flex flex-col"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 font-black text-sm">
                                    CL
                                </div>
                                <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 rounded-full">
                                    Anthropic
                                </span>
                            </div>
                            <h3 className="text-[16px] font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                                Deep Reasoning & Architecture
                            </h3>
                            <p className="text-[13px] text-muted-foreground leading-relaxed flex-1">
                                Choose Claude for complex architectural decisions, systematic refactoring, long-form synthesis, and subtle edge cases.
                            </p>
                            <div className="pt-4 mt-4 border-t border-border/60 flex items-center justify-between text-[12px] font-bold text-primary">
                                <span>Read Claude Guide</span>
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </Link>

                        {/* ChatGPT Card */}
                        <Link
                            href="/articles/chatgpt"
                            className="group rounded-2xl border border-border bg-card p-6 shadow-xs hover:border-emerald-500/40 hover:shadow-md transition-all duration-200 flex flex-col"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-black text-sm">
                                    GP
                                </div>
                                <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
                                    OpenAI
                                </span>
                            </div>
                            <h3 className="text-[16px] font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                                Rapid Prototyping & Speed
                            </h3>
                            <p className="text-[13px] text-muted-foreground leading-relaxed flex-1">
                                Choose ChatGPT for quick exploratory scripts, algorithm scaffolding, syntax debugging, and broad general knowledge.
                            </p>
                            <div className="pt-4 mt-4 border-t border-border/60 flex items-center justify-between text-[12px] font-bold text-primary">
                                <span>Read ChatGPT Guide</span>
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </Link>

                        {/* Gemini Card */}
                        <Link
                            href="/articles/gemini-ai"
                            className="group rounded-2xl border border-border bg-card p-6 shadow-xs hover:border-sky-500/40 hover:shadow-md transition-all duration-200 flex flex-col"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 font-black text-sm">
                                    GM
                                </div>
                                <span className="text-[11px] font-bold text-sky-600 dark:text-sky-400 bg-sky-500/10 border border-sky-500/20 px-2.5 py-0.5 rounded-full">
                                    Google
                                </span>
                            </div>
                            <h3 className="text-[16px] font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                                Massive Context & Multimodal
                            </h3>
                            <p className="text-[13px] text-muted-foreground leading-relaxed flex-1">
                                Choose Gemini when analyzing large repository dumps, full PDF specs, audio/video walkthroughs, or Google Workspace data.
                            </p>
                            <div className="pt-4 mt-4 border-t border-border/60 flex items-center justify-between text-[12px] font-bold text-primary">
                                <span>Read Gemini Guide</span>
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
