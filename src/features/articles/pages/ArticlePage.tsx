import Image from "next/image";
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
                maxWidth="max-w-2xl"
                actions={
                    <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 mt-1">
                        <div className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-slate-400" />
                            <span>{article.publishedAt}</span>
                        </div>
                        <div className="h-3.5 w-px bg-slate-200" />
                        <div className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-slate-400" />
                            <span>{article.readTime}</span>
                        </div>
                    </div>
                }
                rightContent={
                    article.coverImage && (
                        <div className="relative w-full aspect-[4/3] sm:aspect-video md:aspect-[4/3] lg:aspect-video rounded-2xl overflow-hidden shadow-xl border border-slate-200">
                            <Image
                                src={article.coverImage}
                                alt={`${article.title} cover`}
                                fill
                                className="object-cover"
                            />
                        </div>
                    )
                }
            />

            {/* Cover banner */}
            <div className="container-page mt-8 mb-2">
                <div className={`rounded-2xl bg-gradient-to-r ${article.coverTheme} px-7 py-6 border border-slate-100`}>
                    <div className="flex flex-wrap items-center gap-2 mb-4">
                        {article.tags.map((tag) => (
                            <Badge
                                key={tag}
                                className="bg-white/75 text-slate-700 border-0 text-[10px] font-bold uppercase tracking-widest backdrop-blur-sm"
                            >
                                {tag}
                            </Badge>
                        ))}
                    </div>
                    <p className="text-[15px] text-slate-700 leading-[1.75]">
                        {article.summary}
                    </p>
                </div>
            </div>

            {/* Main content area */}
            <section className="section-padding pt-8! lg:pt-10!">
                <div className="container-page">
                    {/* Highlights strip */}
                    <div className="grid gap-3 sm:grid-cols-3 mb-10">
                        {article.highlights.map((highlight) => (
                            <div
                                key={highlight.label}
                                className="rounded-xl border border-slate-100 bg-slate-50 px-5 py-4 flex flex-col gap-1"
                            >
                                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                                    {highlight.label}
                                </p>
                                <p className="text-[15px] font-semibold text-slate-900 leading-snug">
                                    {highlight.value}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Two-column: article + sidebar */}
                    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_288px] xl:grid-cols-[minmax(0,1fr)_312px]">

                        {/* Article body */}
                        <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_1px_3px_0_rgb(0,0,0,0.04),0_4px_24px_0_rgb(0,0,0,0.03)] px-7 py-9 sm:px-10 sm:py-10">
                            <ArticleRenderer sections={article.sections} />
                        </div>

                        {/* Sidebar */}
                        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">

                            {/* Best for */}
                            <div className="rounded-2xl border border-slate-100 bg-white px-5 py-5 shadow-sm">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3.5">
                                    Best for
                                </p>
                                <ul className="space-y-2.5">
                                    {article.bestFor.map((item) => (
                                        <li key={item} className="flex items-start gap-2.5 text-[13.5px] text-slate-600 leading-snug">
                                            <span className="mt-[5px] h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Watch for */}
                            <div className="rounded-2xl border border-slate-100 bg-white px-5 py-5 shadow-sm">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3.5">
                                    Watch for
                                </p>
                                <ul className="space-y-2.5">
                                    {article.watchFor.map((item) => (
                                        <li key={item} className="flex items-start gap-2.5 text-[13.5px] text-slate-600 leading-snug">
                                            <span className="mt-[5px] h-1.5 w-1.5 rounded-full bg-amber-400 shrink-0" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Pricing */}
                            <div className="rounded-2xl border border-slate-100 bg-white px-5 py-5 shadow-sm">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">
                                    Pricing & access
                                </p>
                                <p className="text-[13.5px] text-slate-600 leading-[1.7]">
                                    {article.pricingOverview}
                                </p>
                            </div>

                            {/* Model tiers */}
                            <div className="rounded-2xl border border-slate-100 bg-white px-5 py-5 shadow-sm">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3.5">
                                    Model tiers
                                </p>
                                <div className="space-y-2.5">
                                    {article.modelTiers.map((tier) => (
                                        <div key={tier.name} className="rounded-xl bg-slate-50 border border-slate-100 px-3.5 py-3">
                                            <p className="text-[13px] font-semibold text-slate-900 mb-0.5">
                                                {tier.name}
                                            </p>
                                            <p className="text-[12px] text-slate-500 leading-snug mb-1">
                                                {tier.bestFor}
                                            </p>
                                            <p className="text-[11.5px] text-slate-400 leading-snug">
                                                {tier.notes}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Update cadence */}
                            <div className="rounded-2xl border border-slate-100 bg-white px-5 py-5 shadow-sm">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">
                                    Update cadence
                                </p>
                                <p className="text-[13.5px] text-slate-600 leading-[1.7]">
                                    {article.updateCadence}
                                </p>
                            </div>

                            {/* Quick prompts (dark card) */}
                            <div className="rounded-2xl bg-slate-950 px-5 py-5 shadow-sm">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3.5">
                                    Quick prompts
                                </p>
                                <div className="space-y-2.5">
                                    {article.quickPrompts.map((prompt) => (
                                        <div key={prompt.title} className="rounded-xl bg-slate-900 border border-slate-800 px-3.5 py-3">
                                            <p className="text-[13px] font-semibold text-slate-100 mb-1.5 leading-snug">
                                                {prompt.title}
                                            </p>
                                            <p className="text-[12px] text-slate-400 leading-[1.6]">
                                                {prompt.prompt}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                                <Link
                                    href="/contact"
                                    className={`${buttonVariants({ variant: "secondary" })} mt-4 w-full text-[13px]`}
                                >
                                    Get a custom prompt pack
                                </Link>
                            </div>

                        </aside>
                    </div>
                </div>
            </section>

            {/* Related reads */}
            {related.length > 0 && (
                <section className="section-padding bg-slate-50/80 border-t border-slate-100 mt-8">
                    <div className="container-page">
                        <div className="flex items-center justify-between mb-8">
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Continue reading</p>
                                <h2 className="text-xl font-bold text-slate-900 tracking-tight">Related guides</h2>
                            </div>
                            <Link
                                href="/articles"
                                className={buttonVariants({ variant: "outline", size: "sm" })}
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
