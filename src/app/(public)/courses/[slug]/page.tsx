import { siteUrl } from "@/shared/constants/site";
import { getCourse, getProblems } from "@/shared/api/catalog";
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
    const [track, problems] = await Promise.all([getCourse(slug), getProblems().catch(() => [])]);
    const practice = problems.map(p => p.resource).filter(path => path.startsWith("/courses/" + slug + "/"));
    return <CourseOverviewPage track={track} practice={practice} />;
}
