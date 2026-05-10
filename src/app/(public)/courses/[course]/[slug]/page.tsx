import { notFound } from "next/navigation";
import { getMdxBySlug, getMdxLessonList, getAllMdxParams, mdxExists } from "@/lib/mdx";
import {
  getCourseByCourseAndSlug,
  getAllCourses,
  getCourseSlugForCourse,
} from "@/data/content/courses";
import { CourseLayout } from "../../components/course-layout";
import { CourseRenderer } from "../../components/course-renderer";
import type { Metadata } from "next";
import type { LessonListItem } from "@/types/content";

type Props = {
  params: Promise<{ course: string; slug: string }>;
};

// ─── Static params: merge MDX + legacy TS sources ───

export async function generateStaticParams() {
  // MDX content
  const mdxParams = getAllMdxParams();

  // Legacy TS content
  const tsParams = getAllCourses().map((lesson) => {
    const courseSlug = getCourseSlugForCourse(lesson);
    return { course: courseSlug, slug: lesson.slug };
  });

  // Merge and deduplicate (MDX takes priority)
  const seen = new Set<string>();
  const merged = [];

  for (const p of mdxParams) {
    const key = `${p.course}/${p.slug}`;
    if (!seen.has(key)) {
      seen.add(key);
      merged.push(p);
    }
  }
  for (const p of tsParams) {
    const key = `${p.course}/${p.slug}`;
    if (!seen.has(key)) {
      seen.add(key);
      merged.push(p);
    }
  }

  return merged;
}

// ─── Metadata generation ───

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { course, slug } = await params;

  // Try MDX first
  if (mdxExists(course, slug)) {
    const result = await getMdxBySlug(course, slug);
    if (result) {
      return {
        title: `${result.meta.title} | Gnanadhan Learn`,
        description: result.meta.description,
        keywords: result.meta.keywords,
        authors: [{ name: result.meta.author }],
        openGraph: {
          title: result.meta.title,
          description: result.meta.description,
          type: "website",
          siteName: "Gnanadhan",
        },
        twitter: {
          card: "summary_large_image",
          title: result.meta.title,
          description: result.meta.description,
        },
      };
    }
  }

  // Fallback to legacy TS
  const lesson = getCourseByCourseAndSlug(course, slug);
  if (!lesson) return { title: "Lesson Not Found" };

  return {
    title: `${lesson.title} | Gnanadhan Learn`,
    description: lesson.description,
    keywords: lesson.keywords,
    authors: [{ name: lesson.author }],
    openGraph: {
      title: lesson.title,
      description: lesson.description,
      type: "website",
      siteName: "Gnanadhan",
    },
    twitter: {
      card: "summary_large_image",
      title: lesson.title,
      description: lesson.description,
    },
  };
}

// ─── Page component ───

export default async function CourseLessonPage({ params }: Props) {
  const { course, slug } = await params;

  // ── Strategy 1: MDX content ──
  if (mdxExists(course, slug)) {
    const result = await getMdxBySlug(course, slug);
    if (result) {
      // Get all MDX lessons in this course for sidebar + navigation
      const mdxLessons = getMdxLessonList(course);

      // Also include legacy TS lessons for this course (hybrid sidebar)
      const tsLessons = getAllCourses()
        .filter((c) => getCourseSlugForCourse(c) === course)
        .filter((c) => !mdxLessons.some((m) => m.slug === c.slug))
        .map((c): LessonListItem => ({
          slug: c.slug,
          title: c.title,
          description: c.description,
          category: c.category,
          estimatedReadTime: c.readTime,
          course,
          difficulty: "beginner",
          tags: [],
        }));

      const allLessons = [...mdxLessons, ...tsLessons];

      return (
        <>
          {/* Structured data */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "LearningResource",
                name: result.meta.title,
                description: result.meta.description,
                author: { "@type": "Person", name: result.meta.author },
                datePublished: result.meta.date,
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
                  { "@type": "ListItem", position: 1, name: "Courses", item: "https://gnanadhan.com/courses" },
                  { "@type": "ListItem", position: 2, name: course, item: `https://gnanadhan.com/courses/${course}` },
                  { "@type": "ListItem", position: 3, name: result.meta.title, item: `https://gnanadhan.com/courses/${course}/${slug}` },
                ],
              }),
            }}
          />
          <CourseLayout
            meta={result.meta}
            headings={result.headings}
            courseLessons={allLessons}
            courseSlug={course}
          >
            {result.content}
          </CourseLayout>
        </>
      );
    }
  }

  // ── Strategy 2: Legacy TS content (fallback) ──
  const lesson = getCourseByCourseAndSlug(course, slug);
  if (!lesson) notFound();

  const courseLessons = getAllCourses().filter(
    (c) => getCourseSlugForCourse(c) === course
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LearningResource",
            name: lesson.title,
            description: lesson.description,
            author: { "@type": "Person", name: lesson.author },
            datePublished: lesson.date,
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
              { "@type": "ListItem", position: 1, name: "Courses", item: "https://gnanadhan.com/courses" },
              { "@type": "ListItem", position: 2, name: course, item: `https://gnanadhan.com/courses/${course}` },
              { "@type": "ListItem", position: 3, name: lesson.title, item: `https://gnanadhan.com/courses/${course}/${slug}` },
            ],
          }),
        }}
      />
      <CourseRenderer
        lesson={lesson}
        courseLessons={courseLessons}
        courseSlug={course}
      />
    </>
  );
}
