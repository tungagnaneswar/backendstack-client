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
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-50 border-b border-slate-100">
                    <Image
                        src={article.coverImage}
                        alt={`${article.title} cover`}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                </div>
            )}

            <div className="flex flex-col gap-4 p-6 flex-1">
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                    {article.tags.map((tag) => (
                        <Badge
                            key={tag}
                            className="bg-slate-100/70 text-slate-600 border-0 text-[10px] font-bold uppercase tracking-widest hover:bg-slate-200/70 transition-colors"
                        >
                            {tag}
                        </Badge>
                    ))}
                </div>

                {/* Title + excerpt */}
                <div className="flex-1">
                    <h3 className="text-[17px] font-extrabold text-slate-900 tracking-tight mb-2.5 leading-snug group-hover:text-indigo-600 transition-colors">
                        {article.title}
                    </h3>
                    <p className="text-[14px] text-slate-500 leading-relaxed line-clamp-3">
                        {article.excerpt}
                    </p>
                </div>



                {/* Footer */}
                <div className="flex items-center justify-between text-[12px] font-bold text-slate-400 border-t border-slate-100 pt-4 mt-2">
                    <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        {article.readTime}
                    </div>
                    <span className="inline-flex items-center gap-1 text-indigo-600 group-hover:gap-1.5 transition-all font-bold">
                        Read guide
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>
                </div>
            </div>
        </Link>
    );
}
