import type { Metadata } from "next";
import { ArticlePage } from "@/features/articles/pages/ArticlePage";
import { getArticle } from "@/shared/api/catalog";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);

  return {
    title: `${article.title}`,
    alternates: { canonical: "/articles/" + slug },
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
