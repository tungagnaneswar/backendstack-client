import { siteUrl } from "@/shared/constants/site";
import { getCourse } from "@/shared/api/catalog";
import type { Metadata } from "next";
import { CourseOverviewPage } from "@/features/courses/pages/CourseOverviewPage";

type Props = {
    params: Promise<{ slug: string }>;
};

export async function generateMetadata({
    params,
}: Props): Promise<Metadata> {
    const { slug } = await params;
    const course = await getCourse(slug);

    return {
        title: `${course.title}`,
        alternates: { canonical: siteUrl("/courses/" + slug) },
        robots: { index: course.lessons.length > 0 },
        description: course.description,
        openGraph: {
            title: course.title,
            description: course.description,
            type: "website",
            url: siteUrl(`/courses/${slug}`),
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
    return <CourseOverviewPage track={await getCourse(slug)} />;
}
