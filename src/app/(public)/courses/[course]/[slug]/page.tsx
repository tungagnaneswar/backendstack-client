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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title,
            description: article.description,
            author: {
              "@type": "Person",
              name: article.author,
            },
            datePublished: article.date,
            publisher: {
              "@type": "Organization",
              name: "Gnanadhan",
              logo: {
                "@type": "ImageObject",
                url: "https://gnanadhan.com/favicon.ico",
              },
            },
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": `https://gnanadhan.com/courses/${course}/${slug}`,
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Courses",
                item: "https://gnanadhan.com/courses",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: course,
                item: `https://gnanadhan.com/courses/${course}`,
              },
              {
                "@type": "ListItem",
                position: 3,
                name: article.title,
                item: `https://gnanadhan.com/courses/${course}/${slug}`,
              },
            ],
          }),
        }}
      />
      <ArticleRenderer article={article} courseArticles={courseArticles} courseSlug={course} />
    </>
  );
}
