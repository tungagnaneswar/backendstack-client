import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, Sparkles } from "lucide-react";
import { Badge } from "@/shared/ui/badge";
import type { ArticleSummary } from "@/features/articles/types";

const providerMeta: Record<string, { provider: string; pillClass: string }> = {
    "claude-ai": {
        provider: "Anthropic",
        pillClass: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20",
    },
    "chatgpt": {
        provider: "OpenAI",
        pillClass: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20",
    },
    "gemini-ai": {
        provider: "Google",
        pillClass: "bg-sky-500/10 text-sky-700 dark:text-sky-400 border-sky-500/20",
    },
};

export function ArticleCard({ article }: { article: ArticleSummary }) {
    const meta = providerMeta[article.slug] || {
        provider: "AI Research",
        pillClass: "bg-primary/10 text-primary border-primary/20",
    };

    return (
        <Link
            href={`/articles/${article.slug}`}
            className="group relative flex flex-col rounded-2xl border border-border bg-card text-card-foreground shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-primary/40 overflow-hidden"
        >
            {/* Top Accent Gradient Bar */}
            <div className={`h-[3px] w-full bg-gradient-to-r ${article.coverTheme}`} />

            {/* Cover Image */}
            {article.coverImage && (
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-muted/40 border-b border-border">
                    <Image
                        src={article.coverImage}
                        alt={`${article.title} cover`}
                        fill
                        sizes="(min-width: 1024px) 360px, (min-width: 768px) 46vw, 94vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div className="absolute top-3 left-3">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border backdrop-blur-md shadow-xs ${meta.pillClass}`}>
                            <Sparkles className="w-3 h-3" />
                            {meta.provider}
                        </span>
                    </div>
                </div>
            )}

            <div className="flex flex-col gap-3.5 p-6 flex-1">
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                    {article.tags.map((tag) => (
                        <Badge
                            key={tag}
                            className="bg-muted text-muted-foreground border-0 text-[10px] font-bold uppercase tracking-wider hover:bg-muted/80 transition-colors"
                        >
                            {tag}
                        </Badge>
                    ))}
                </div>

                {/* Title + excerpt */}
                <div className="flex-1">
                    <h3 className="text-[17px] font-extrabold text-foreground tracking-tight mb-2 leading-snug group-hover:text-primary transition-colors">
                        {article.title}
                    </h3>
                    <p className="text-[13px] text-muted-foreground leading-relaxed line-clamp-3 mb-3.5 font-normal">
                        {article.excerpt}
                    </p>

                    {/* Key Highlights */}
                    {article.highlights && article.highlights.length > 0 && (
                        <div className="grid grid-cols-2 gap-2 pt-3 border-t border-border/60 text-[11px]">
                            {article.highlights.slice(0, 2).map((h) => (
                                <div key={h.label} className="bg-muted/40 rounded-lg p-2 border border-border/50">
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">{h.label}</span>
                                    <span className="font-semibold text-foreground truncate block">{h.value}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between text-[12px] font-semibold text-muted-foreground border-t border-border pt-4 mt-1">
                    <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-primary" />
                        {article.readTime}
                    </div>
                    <span className="inline-flex items-center gap-1 text-primary group-hover:gap-1.5 transition-all font-bold">
                        Read guide
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>
                </div>
            </div>
        </Link>
    );
}
