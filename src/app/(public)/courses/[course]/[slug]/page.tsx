import { notFound } from "next/navigation";
import {
  getCourseByCourseAndSlug,
  getAllCourses,
  getCourseSlugForCourse,
} from "@/data/content/courses";
import { CourseRenderer } from "../../components/course-renderer";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ course: string; slug: string }>;
};

export async function generateStaticParams() {
  return getAllCourses().map((lesson) => {
    const courseSlug = getCourseSlugForCourse(lesson);
    return { course: courseSlug, slug: lesson.slug };
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { course, slug } = await params;
  const lesson = getCourseByCourseAndSlug(course, slug);

  if (!lesson) {
    return { title: "Lesson Not Found" };
  }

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

export default async function CourseLessonPage({ params }: Props) {
  const { course, slug } = await params;
  const lesson = getCourseByCourseAndSlug(course, slug);

  if (!lesson) {
    notFound();
  }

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
            author: {
              "@type": "Person",
              name: lesson.author,
            },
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
