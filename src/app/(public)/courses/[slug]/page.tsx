import type { Metadata } from "next";
import { CourseOverviewPage } from "@/features/courses/pages/CourseOverviewPage";
import { getCourseBySlug, getCourses } from "@/data/content/courses/course-catalog";

type Props = {
    params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
    return getCourses().map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
    params,
}: Props): Promise<Metadata> {
    const { slug } = await params;
    const course = getCourseBySlug(slug);

    if (!course) {
        return { title: "Course Not Found | Gnanadhan" };
    }

    return {
        title: `${course.title} | Gnanadhan Learn`,
        description: course.description,
        openGraph: {
            title: course.title,
            description: course.description,
            type: "website",
            url: `https://gnanadhan.com/courses/${slug}`,
        },
        twitter: {
            card: "summary_large_image",
            title: course.title,
            description: course.description,
        },
    };
}

export default async function Page({ params }: Props) {
    const { slug } = await params;
    return <CourseOverviewPage course={slug} />;
}
