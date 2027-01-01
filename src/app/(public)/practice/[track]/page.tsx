import { notFound } from "next/navigation";
import { Practice } from "@/features/practice/Practice";
import { getTracks, getProblems } from "@/shared/api/catalog";

type Props = { params: Promise<{ track: string }> };

async function getTrack({ params }: Props) {
  const { track } = await params;
  return (await getTracks()).find(item => item.slug === track) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const track = await getTrack(props);
  return {
    title: track.label + " practice problems",
    description: "Practice " + track.label + " with original problems, examples, hints and solutions.",
    alternates: { canonical: "/practice/" + track.slug },
  };
}

export default async function Page(props: Props) {
  const { track: slug } = await props.params;
  const [track, problems, tracks] = await Promise.all([getTrack(props), getProblems(slug), getTracks()]);
  return <Practice key={track.slug} track={track.slug} problems={problems} tracks={tracks} />;
}
