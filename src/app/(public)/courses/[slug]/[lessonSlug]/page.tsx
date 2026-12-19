import {
    CourseLessonPage,
    getCourseLessonMetadata,
} from "@/features/courses/pages/CourseLessonPage";

type Props = {
    params: Promise<{ slug: string; lessonSlug: string }>;
};

export async function generateMetadata({ params }: Props) {
    const { slug, lessonSlug } = await params;
    return getCourseLessonMetadata({ course: slug, slug: lessonSlug });
}

export default async function Page({ params }: Props) {
    const { slug, lessonSlug } = await params;
    return <CourseLessonPage course={slug} slug={lessonSlug} />;
}
