import { siteUrl } from "@/shared/constants/site";
import { lessonProblems } from "@/features/practice/catalog";
import { getLesson, getCourse, getProblems } from "@/shared/api/catalog";
import { CourseRenderer } from "@/features/courses/components/course-renderer";
import type { Metadata } from "next";

export type CourseLessonRouteParams = { course: string; slug: string };

export async function getCourseLessonMetadata({
  course,
  slug,
}: CourseLessonRouteParams): Promise<Metadata> {
  const lesson = await getLesson(course, slug);
  return {
    title: `${lesson.title}`,
    alternates: { canonical: siteUrl("/courses/" + course + "/" + slug) },
    description: lesson.description,
    keywords: lesson.keywords,
    authors: [{ name: lesson.author }],
    openGraph: {
      title: lesson.title,
      description: lesson.description,
      type: "website",
      siteName: "BackendStack",
    },
    twitter: {
      card: "summary_large_image",
      title: lesson.title,
      description: lesson.description,
    },
  };
}

export async function CourseLessonPage({ course, slug }: CourseLessonRouteParams) {
  const [lesson, track, problems] = await Promise.all([
    getLesson(course, slug), getCourse(course), getProblems().catch(() => []),
  ]);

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
            datePublished: lesson.date || undefined,
            publisher: {
              "@type": "Organization",
              name: "BackendStack",
              logo: {
                "@type": "ImageObject",
                url: siteUrl("/favicon.ico"),
              },
            },
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": siteUrl(`/courses/${course}/${slug}`),
            },
          }).replace(/</g, "\\u003c"),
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
                item: siteUrl("/courses"),
              },
              {
                "@type": "ListItem",
                position: 2,
                name: course,
                item: siteUrl(`/courses/${course}`),
              },
              {
                "@type": "ListItem",
                position: 3,
                name: lesson.title,
                item: siteUrl(`/courses/${course}/${slug}`),
              },
            ],
          }).replace(/</g, "\\u003c"),
        }}
      />
      <CourseRenderer
        lesson={lesson}
        problems={lessonProblems(problems, course, slug)}
        key={course + "/" + slug}
        courseLessons={track.lessons.map(({ slug, title }) => ({ slug, title }))}
        courseTitle={track.title}
        courseLevel={track.level}
        courseSlug={course}
      />
    </>
  );
}
