import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { Badge } from "@/shared/ui/badge";
import type { Article } from "@/features/articles/types";

export function ArticleCard({ article }: { article: Article }) {
    return (
        <Link
            href={`/articles/${article.slug}`}
            className="group relative flex flex-col rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-slate-300 overflow-hidden"
        >
            {/* Accent bar */}
            <div className={`h-[3px] w-full bg-gradient-to-r ${article.coverTheme}`} />

            {/* Optional Cover Image */}
            {article.coverImage && (
                <div className="relative w-full h-48 overflow-hidden bg-slate-100">
                    <Image
                        src={article.coverImage}
                        alt={`${article.title} cover`}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                </div>
            )}

            <div className="flex flex-col gap-4 p-6 flex-1">
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                    {article.tags.map((tag) => (
                        <Badge
                            key={tag}
                            className="bg-slate-50 text-slate-500 border border-slate-100 text-[10px] font-bold uppercase tracking-widest"
                        >
                            {tag}
                        </Badge>
                    ))}
                </div>

                {/* Title + excerpt */}
                <div className="flex-1">
                    <h3 className="text-[16px] font-bold text-slate-900 tracking-tight mb-2 leading-snug group-hover:text-indigo-600 transition-colors">
                        {article.title}
                    </h3>
                    <p className="text-[13.5px] text-slate-500 leading-[1.7] line-clamp-3">
                        {article.excerpt}
                    </p>
                </div>

                {/* Highlights */}
                <div className="space-y-1.5 border-t border-slate-100 pt-4">
                    {article.highlights.map((highlight) => (
                        <div key={highlight.label} className="flex items-center justify-between">
                            <span className="text-[12px] font-semibold text-slate-500">{highlight.label}</span>
                            <span className="text-[12px] text-slate-700 font-medium">{highlight.value}</span>
                        </div>
                    ))}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between text-[12px] font-semibold text-slate-400 border-t border-slate-100 pt-3">
                    <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        {article.readTime}
                    </div>
                    <span className="inline-flex items-center gap-1 text-indigo-600 group-hover:gap-1.5 transition-all">
                        Read guide
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>
                </div>
            </div>
        </Link>
    );
}
