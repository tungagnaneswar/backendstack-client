import { notFound } from "next/navigation";
import { PathOverviewPage } from "@/features/paths/pages/PathOverviewPage";
import { mockGnanapaths } from "@/data/mock/gnanapaths";

type Props = {
    params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
    return mockGnanapaths.map((path) => ({ slug: path.slug }));
}

export default async function Page({ params }: Props) {
    const { slug } = await params;
    const path = mockGnanapaths.find((p) => p.slug === slug);

    if (!path) {
        notFound();
    }

    return <PathOverviewPage pathData={path} />;
}
