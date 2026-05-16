import type { Metadata } from "next";
import { ArticlePage } from "@/features/articles/pages/ArticlePage";
import { getArticleBySlug, getArticles } from "@/data/content/articles";

export async function generateStaticParams() {
  return getArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return {
      title: "Article not found | Gnanadhan",
      description: "The article you are looking for does not exist.",
    };
  }

  return {
    title: `${article.title} | Gnanadhan`,
    description: article.excerpt,
    keywords: article.tags,
  };
}

export default async function ArticleRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ArticlePage slug={slug} />;
}
