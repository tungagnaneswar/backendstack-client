import { notFound } from "next/navigation";
import { getArticleByCourseAndSlug, getAllArticles, getCourseSlugForArticle } from "@/content/articles";
import { ArticleRenderer } from "../../components/article-renderer";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ course: string; slug: string }>;
};

export async function generateStaticParams() {
  return getAllArticles().map((article) => {
    const courseSlug = getCourseSlugForArticle(article);
    return { course: courseSlug, slug: article.slug };
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { course, slug } = await params;
  const article = getArticleByCourseAndSlug(course, slug);

  if (!article) {
    return { title: "Article Not Found" };
  }

  return {
    title: `${article.title} | Gnanadhan Learn`,
    description: article.description,
    keywords: article.keywords,
    authors: [{ name: article.author }],
    openGraph: {
      title: article.title,
      description: article.description,
      type: "article",
      publishedTime: article.date,
      authors: [article.author],
      siteName: "Gnanadhan",
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
    },
  };
}

export default async function LearnArticlePage({ params }: Props) {
  const { course, slug } = await params;
  const article = getArticleByCourseAndSlug(course, slug);

  if (!article) {
    notFound();
  }

  const courseArticles = getAllArticles().filter(
    (a) => getCourseSlugForArticle(a) === course
  );

  return <ArticleRenderer article={article} courseArticles={courseArticles} courseSlug={course} />;
}
