import { notFound } from "next/navigation";
import { getMdxBySlug, getMdxLessonList, getAllMdxParams, mdxExists } from "@/shared/lib/mdx";
import { getCourseByCourseAndSlug, getAllCourses, getCourseSlugForCourse } from "@/data/content/courses";
import { CourseLayout } from "@/features/courses/components/course-layout";
import { CourseRenderer } from "@/features/courses/components/course-renderer";
import type { Metadata } from "next";
import type { LessonListItem } from "@/shared/types/content";

export type CourseLessonRouteParams = { course: string; slug: string };

export async function getCourseLessonStaticParams() {
  const mdxParams = getAllMdxParams();

  const tsParams = getAllCourses().map((lesson) => {
    const courseSlug = getCourseSlugForCourse(lesson);
    return { course: courseSlug, slug: lesson.slug };
  });

  const seen = new Set<string>();
  const merged: { course: string; slug: string }[] = [];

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

export async function getCourseLessonMetadata({
  course,
  slug,
}: CourseLessonRouteParams): Promise<Metadata> {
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

export async function CourseLessonPage({ course, slug }: CourseLessonRouteParams) {
  if (mdxExists(course, slug)) {
    const result = await getMdxBySlug(course, slug);
    if (result) {
      const mdxLessons = getMdxLessonList(course);

      const tsLessons = getAllCourses()
        .filter((c) => getCourseSlugForCourse(c) === course)
        .filter((c) => !mdxLessons.some((m) => m.slug === c.slug))
        .map(
          (c): LessonListItem => ({
            slug: c.slug,
            title: c.title,
            description: c.description,
            category: c.category,
            estimatedReadTime: c.readTime,
            course,
            difficulty: "beginner",
            tags: [],
          })
        );

      const allLessons = [...mdxLessons, ...tsLessons];

      return (
        <>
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
                    name: result.meta.title,
                    item: `https://gnanadhan.com/courses/${course}/${slug}`,
                  },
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
                name: lesson.title,
                item: `https://gnanadhan.com/courses/${course}/${slug}`,
              },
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

