'use client';

import { useState } from "react";
import Link from "next/link";
import { Activity, MessageSquare, ArrowRight, Search, Compass } from "lucide-react";
import type { ArticleSummary } from "../types";
import { ArticleCard } from "@/features/articles/components/ArticleCard";
import { EmptyState } from "@/shared/ui/empty-state";
import { Input } from "@/shared/ui/input";

export function ArticlesPage({ allArticles }: { allArticles: ArticleSummary[] }) {
    const [selectedCategory, setSelectedCategory] = useState<string>("All");
    const [searchQuery, setSearchQuery] = useState<string>("");

    const tools = allArticles.filter(article => article.kind !== "incident");
    const q = searchQuery.toLowerCase().trim();
    const filteredArticles = allArticles.filter((article) => {
        const incident = article.kind === "incident";
        if (selectedCategory === "Incidents" && !incident) return false;
        if (selectedCategory === "Tools" && incident) return false;
        return [article.title, article.excerpt, ...article.tags]
            .some(text => text.toLowerCase().includes(q));
    });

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
                        <Activity className="w-3.5 h-3.5 text-primary" />
                        <span>Developer guides</span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black text-foreground tracking-tight leading-[1.12] mb-6">
                        What went{' '}
                        <span className="gradient-text">
                            wrong?
                        </span>
                    </h1>

                    <p className="text-base md:text-lg text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto font-normal">
                        Investigate a slow API, a lost response or a stuck queue. Read the evidence, choose what to check next and prove your fix in a simulated incident.
                    </p>

                    {/* CTAs */}
                    <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
                        <button
                            onClick={() => document.getElementById('guides')?.scrollIntoView({ behavior: 'smooth' })}
                            className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl font-bold text-[14px] shadow-sm transition-all duration-150 hover:-translate-y-0.5"
                        >
                            Browse All Guides <ArrowRight className="w-4 h-4" />
                        </button>
                        <Link href="/courses/production/latency" className="rounded-xl border bg-card px-6 py-3 text-sm font-semibold hover:border-primary">
                            Study API latency
                        </Link>
                    </div>
                </div>
            </section>

            {/* ── Guides Catalog ────────────────────────────────────────────── */}
            <section id="guides" className="section-padding pt-4! lg:pt-6! pb-14">
                <div className="container-page">
                    {/* Controls Bar: Category Filter + Search */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 pb-5 border-b border-border">
                        <div className="flex flex-wrap items-center gap-2">
                            {[
                                { key: "All", label: `All Guides (${allArticles.length})` },
                                { key: "Incidents", label: `Debugging cases (${allArticles.length - tools.length})` },
                                { key: "Tools", label: `Developer tools (${tools.length})` },
                            ].map((tab) => (
                                <button
                                    key={tab.key}
                                    aria-pressed={selectedCategory === tab.key}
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
                                description="Try adjusting your search query or reset your category filter."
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
            {selectedCategory !== "Incidents" && !searchQuery.trim() && tools.length > 0 && <section id="decision-matrix" className="section-padding bg-muted/20 border-t border-border">
                <div className="container-page max-w-5xl">
                    <div className="text-center max-w-2xl mx-auto mb-10">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-[11px] font-bold uppercase tracking-wider text-primary mb-3">
                            <Compass className="w-3.5 h-3.5" /> Decision Helper
                        </span>
                        <h2 className="text-3xl font-extrabold text-foreground tracking-tight">Choosing an AI assistant</h2>
                        <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                            Compare the tasks covered in each guide.
                        </p>
                    </div>

                    <div className="grid gap-5 md:grid-cols-3">
                        {tools.map(article => (
                            <Link
                                key={article.slug}
                                href={"/articles/" + article.slug}
                                className="group rounded-2xl border border-border bg-card p-6 shadow-xs hover:border-primary/40 hover:shadow-md transition-all duration-200 flex flex-col"
                            >
                                <span className="text-xs font-semibold text-primary">{article.tags[0]}</span>
                                <h3 className="mt-3 mb-2 text-base font-bold group-hover:text-primary">
                                    {article.title.split(":")[0]}
                                </h3>
                                <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                                    {article.highlights.find(item => item.label === "Best at")?.value ?? article.excerpt}
                                </p>
                                <span className="mt-5 flex items-center gap-2 text-sm font-semibold">
                                    Read guide <ArrowRight size={15} />
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>}
        </main>
    );
}
