import type { Article } from "@/features/articles/types";
import { ArticleCard } from "@/features/articles/components/ArticleCard";

export function ArticleListing({ articles }: { articles: Article[] }) {
    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
                <ArticleCard key={article.slug} article={article} />
            ))}
        </div>
    );
}
