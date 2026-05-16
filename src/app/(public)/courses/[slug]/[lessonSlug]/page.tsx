import {
    CourseLessonPage,
    getCourseLessonMetadata,
    getCourseLessonStaticParams,
} from "@/features/courses/pages/CourseLessonPage";

type Props = {
    params: Promise<{ slug: string; lessonSlug: string }>;
};

export async function generateStaticParams() {
    const staticParams = await getCourseLessonStaticParams();

    return staticParams.map((params) => ({
        slug: params.course,
        lessonSlug: params.slug,
    }));
}

export async function generateMetadata({ params }: Props) {
    const { slug, lessonSlug } = await params;
    return getCourseLessonMetadata({ course: slug, slug: lessonSlug });
}

export default async function Page({ params }: Props) {
    const { slug, lessonSlug } = await params;
    return <CourseLessonPage course={slug} slug={lessonSlug} />;
}
