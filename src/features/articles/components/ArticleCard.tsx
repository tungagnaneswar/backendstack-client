import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { Badge } from "@/shared/ui/badge";
import type { Article } from "@/features/articles/types";

export function ArticleCard({ article }: { article: Article }) {
    return (
        <Link
            href={`/articles/${article.slug}`}
            className="group relative rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
            <div className={`h-1.5 w-full rounded-t-2xl bg-gradient-to-r ${article.coverTheme}`} />
            <div className="flex flex-col gap-4 p-5">
                <div className="flex flex-wrap gap-1.5">
                    {article.tags.map((tag) => (
                        <Badge
                            key={tag}
                            className="bg-slate-50 text-slate-600 border-0 text-[10px] font-bold uppercase tracking-wider"
                        >
                            {tag}
                        </Badge>
                    ))}
                </div>

                <div>
                    <h3 className="text-lg font-bold text-slate-900 tracking-tight mb-1.5 group-hover:text-indigo-600 transition-colors">
                        {article.title}
                    </h3>
                    <p className="text-[14px] text-slate-500 leading-relaxed line-clamp-3">
                        {article.excerpt}
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-2 text-sm text-slate-500">
                    {article.highlights.map((highlight) => (
                        <div key={highlight.label} className="flex items-center justify-between">
                            <span className="font-semibold text-slate-700 text-[13px]">{highlight.label}</span>
                            <span className="text-[13px]">{highlight.value}</span>
                        </div>
                    ))}
                </div>

                <div className="flex items-center justify-between text-xs font-semibold text-slate-400 border-t border-slate-100 pt-3">
                    <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5" />
                        {article.readTime}
                    </div>
                    <span className="inline-flex items-center gap-1 text-indigo-600">
                        Read guide
                        <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                </div>
            </div>
        </Link>
    );
}
