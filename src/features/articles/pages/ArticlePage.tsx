import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, Sparkles } from "lucide-react";
import { getArticle, getArticles } from "@/shared/api/catalog";
import { ArticleRenderer } from "@/features/articles/components/article-renderer";
import { ArticleCard } from "@/features/articles/components/ArticleCard";
import { Badge } from "@/shared/ui/badge";
import { buttonVariants } from "@/shared/ui/button";
import { PageHeader } from "@/shared/ui/page-header";

export async function ArticlePage({ slug }: { slug: string }) {
    const [article, summaries] = await Promise.all([getArticle(slug), getArticles()]);
    const related = summaries.filter((item) => item.slug !== slug && item.kind === article.kind).slice(0, 2);

    return (
        <main className="min-h-screen bg-background text-foreground">
            <PageHeader
                backLink={{ href: "/articles", label: "Back to articles" }}
                badge={{ icon: Sparkles, text: article.kind === "incident" ? "Simulated incident" : "AI guide" }}
                title={article.title}
                subtitle={article.excerpt}
                maxWidth="max-w-2xl"
                actions={
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mt-1">
                        <div className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-muted-foreground/70" />
                            <span>{article.publishedAt}</span>
                        </div>
                        <div className="h-3.5 w-px bg-border" />
                        <div className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-muted-foreground/70" />
                            <span>{article.readTime}</span>
                        </div>
                    </div>
                }
                rightContent={
                    article.coverImage && (
                        <div className="relative w-full aspect-[4/3] sm:aspect-video md:aspect-[4/3] lg:aspect-video rounded-2xl overflow-hidden border border-border">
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
                <div className={`rounded-2xl bg-gradient-to-r ${article.coverTheme} px-7 py-6 border border-border/50`}>
                    <div className="flex flex-wrap items-center gap-2 mb-4">
                        {article.tags.map((tag) => (
                            <Badge
                                key={tag}
                                className="bg-white/80 dark:bg-black/40 text-slate-800 dark:text-neutral-200 border-0 text-[10px] font-bold uppercase tracking-widest backdrop-blur-sm"
                            >
                                {tag}
                            </Badge>
                        ))}
                    </div>
                    <p className="text-[15px] text-slate-800 dark:text-neutral-200 leading-[1.75]">
                        {article.kind === "incident" ? "Before reading the diagnosis, write down your first hypothesis and one measurement that would rule it out." : article.summary}
                    </p>
                </div>
            </div>

            {/* Main content area */}
            <section className="section-padding pt-8! lg:pt-10!">
                <div className="container-page">
                    {/* Highlights strip */}
                    <div className={article.kind === "incident" ? "grid gap-3 sm:grid-cols-2 mb-10" : "grid gap-3 sm:grid-cols-3 mb-10"}>
                        {article.highlights.map((highlight) => (
                            <div
                                key={highlight.label}
                                className="rounded-xl border border-border bg-card px-5 py-4 flex flex-col gap-1 text-card-foreground"
                            >
                                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                                    {highlight.label}
                                </p>
                                <p className="text-[15px] font-semibold text-foreground leading-snug">
                                    {highlight.value}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Two-column: article + sidebar */}
                    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_288px] xl:grid-cols-[minmax(0,1fr)_312px]">

                        {/* Article body */}
                        <div className="bg-card rounded-2xl border border-border shadow-sm px-7 py-9 sm:px-10 sm:py-10 text-card-foreground">
                            <ArticleRenderer sections={article.sections} />
                        </div>

                        {/* Sidebar */}
                        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">

                            {/* Best for */}
                            <div className="rounded-2xl border border-border bg-card px-5 py-5 shadow-sm text-card-foreground">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-3.5">
                                    Best for
                                </p>
                                <ul className="space-y-2.5">
                                    {article.bestFor.map((item) => (
                                        <li key={item} className="flex items-start gap-2.5 text-[13.5px] text-muted-foreground leading-snug">
                                            <span className="mt-[5px] h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Watch for */}
                            <div className="rounded-2xl border border-border bg-card px-5 py-5 shadow-sm text-card-foreground">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-3.5">
                                    Watch for
                                </p>
                                <ul className="space-y-2.5">
                                    {article.watchFor.map((item) => (
                                        <li key={item} className="flex items-start gap-2.5 text-[13.5px] text-muted-foreground leading-snug">
                                            <span className="mt-[5px] h-1.5 w-1.5 rounded-full bg-amber-400 shrink-0" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {article.kind === "incident" ? (
                                <div className="space-y-4 rounded-2xl border bg-card p-5 text-sm">
                                    <p className="font-semibold">Reproduce the problem</p>
                                    {article.lesson && <Link className="block underline" href={"/courses/" + article.lesson}>Open the related lesson</Link>}
                                    <a className="block underline" href="/labs/reservation-lab.zip" download>Download the reservation project</a>
                                </div>
                            ) : <>
                            {/* Pricing */}
                            <div className="rounded-2xl border border-border bg-card px-5 py-5 shadow-sm text-card-foreground">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-3">
                                    Pricing & access
                                </p>
                                <p className="text-[13.5px] text-muted-foreground leading-[1.7]">
                                    {article.pricingOverview}
                                </p>
                            </div>

                            {/* Model tiers */}
                            <div className="rounded-2xl border border-border bg-card px-5 py-5 shadow-sm text-card-foreground">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-3.5">
                                    Model tiers
                                </p>
                                <div className="space-y-2.5">
                                    {article.modelTiers.map((tier) => (
                                        <div key={tier.name} className="rounded-xl bg-muted/40 border border-border px-3.5 py-3">
                                            <p className="text-[13px] font-semibold text-foreground mb-0.5">
                                                {tier.name}
                                            </p>
                                            <p className="text-[12px] text-muted-foreground leading-snug mb-1">
                                                {tier.bestFor}
                                            </p>
                                            <p className="text-[11.5px] text-muted-foreground/75 leading-snug">
                                                {tier.notes}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Update cadence */}
                            <div className="rounded-2xl border border-border bg-card px-5 py-5 shadow-sm text-card-foreground">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-3">
                                    Update cadence
                                </p>
                                <p className="text-[13.5px] text-muted-foreground leading-[1.7]">
                                    {article.updateCadence}
                                </p>
                            </div>

                            {/* Quick prompts (dark card) */}
                            <div className="rounded-2xl bg-card border border-border px-5 py-5 shadow-sm text-card-foreground">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-3.5">
                                    Quick prompts
                                </p>
                                <div className="space-y-2.5">
                                    {article.quickPrompts.map((prompt) => (
                                        <div key={prompt.title} className="rounded-xl bg-muted/40 border border-border px-3.5 py-3">
                                            <p className="text-[13px] font-semibold text-foreground mb-1.5 leading-snug">
                                                {prompt.title}
                                            </p>
                                            <p className="text-[12px] text-muted-foreground leading-[1.6]">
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

                            </>}
                        </aside>
                    </div>
                </div>
            </section>

            {/* Related reads */}
            {related.length > 0 && (
                <section className="section-padding bg-muted/30 border-t border-border mt-8">
                    <div className="container-page">
                        <div className="flex items-center justify-between mb-8">
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Continue reading</p>
                                <h2 className="text-xl font-bold text-foreground tracking-tight">Related guides</h2>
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
