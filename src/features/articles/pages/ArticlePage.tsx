import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Clock, Sparkles } from "lucide-react";
import { getArticleBySlug, getArticles } from "@/data/content/articles";
import { ArticleRenderer } from "@/features/articles/components/article-renderer";
import { ArticleCard } from "@/features/articles/components/ArticleCard";
import { Badge } from "@/shared/ui/badge";
import { buttonVariants } from "@/shared/ui/button";
import { PageHeader } from "@/shared/ui/page-header";

export function ArticlePage({ slug }: { slug: string }) {
    const article = getArticleBySlug(slug);

    if (!article) {
        notFound();
    }

    const related = getArticles().filter((item) => item.slug !== slug).slice(0, 2);

    return (
        <main className="min-h-screen bg-white">
            <PageHeader
                backLink={{ href: "/articles", label: "Back to articles" }}
                badge={{ icon: Sparkles, text: "AI Guide" }}
                title={article.title}
                subtitle={article.excerpt}
                actions={
                    <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
                        <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            {article.publishedAt}
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            {article.readTime}
                        </div>
                    </div>
                }
            />

            <section className="section-padding pt-4! lg:pt-6!">
                <div className="container-page">
                    <div className={`rounded-2xl border border-slate-200 bg-linear-to-r ${article.coverTheme} p-6 md:p-8 mb-8`}>
                        <div className="flex flex-wrap items-center gap-2">
                            {article.tags.map((tag) => (
                                <Badge
                                    key={tag}
                                    className="bg-white/70 text-slate-700 border-0 text-[11px] font-bold uppercase tracking-wider"
                                >
                                    {tag}
                                </Badge>
                            ))}
                        </div>
                        <p className="mt-4 text-base text-slate-700 max-w-2xl leading-relaxed">
                            {article.summary}
                        </p>
                    </div>

                    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
                        <div className="space-y-8">
                            <div className="grid gap-3 sm:grid-cols-3">
                                {article.highlights.map((highlight) => (
                                    <div
                                        key={highlight.label}
                                        className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                                    >
                                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                            {highlight.label}
                                        </p>
                                        <p className="mt-1.5 text-base font-bold text-slate-900">
                                            {highlight.value}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-7 shadow-sm">
                                <ArticleRenderer sections={article.sections} />
                            </div>
                        </div>

                        <aside className="space-y-5">
                            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                                    Best for
                                </p>
                                <ul className="space-y-2.5 text-sm text-slate-600">
                                    {article.bestFor.map((item) => (
                                        <li key={item} className="flex items-start gap-2">
                                            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                                    Watch for
                                </p>
                                <ul className="space-y-2.5 text-sm text-slate-600">
                                    {article.watchFor.map((item) => (
                                        <li key={item} className="flex items-start gap-2">
                                            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-amber-500 shrink-0" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                                    Pricing and access
                                </p>
                                <p className="text-sm text-slate-600 leading-relaxed">
                                    {article.pricingOverview}
                                </p>
                            </div>

                            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                                    Model tiers
                                </p>
                                <div className="space-y-3">
                                    {article.modelTiers.map((tier) => (
                                        <div key={tier.name} className="rounded-xl bg-slate-50 p-3.5">
                                            <p className="text-sm font-semibold text-slate-900 mb-1">
                                                {tier.name}
                                            </p>
                                            <p className="text-xs text-slate-500 mb-1.5">
                                                {tier.bestFor}
                                            </p>
                                            <p className="text-xs text-slate-400">
                                                {tier.notes}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                                    Update cadence
                                </p>
                                <p className="text-sm text-slate-600 leading-relaxed">
                                    {article.updateCadence}
                                </p>
                            </div>

                            <div className="rounded-2xl border border-slate-200 bg-slate-950 p-5 shadow-sm text-white">
                                <p className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-3">
                                    Quick prompts
                                </p>
                                <div className="space-y-3">
                                    {article.quickPrompts.map((prompt) => (
                                        <div key={prompt.title} className="rounded-xl bg-slate-900 p-3.5">
                                            <p className="text-sm font-semibold text-white mb-1.5">
                                                {prompt.title}
                                            </p>
                                            <p className="text-xs text-slate-300 leading-relaxed">
                                                {prompt.prompt}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                                <Link
                                    href="/contact"
                                    className={`${buttonVariants({ variant: "secondary" })} mt-4 w-full`}
                                >
                                    Get a custom prompt pack
                                </Link>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>

            {related.length > 0 && (
                <section className="section-padding bg-slate-50">
                    <div className="container-page">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-slate-900">Related reads</h2>
                            <Link
                                href="/articles"
                                className={buttonVariants({ variant: "outline" })}
                            >
                                All articles
                            </Link>
                        </div>
                        <div className="grid gap-6 md:grid-cols-2">
                            {related.map((item) => (
                                <ArticleCard key={item.slug} article={item} />
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </main>
    );
}
