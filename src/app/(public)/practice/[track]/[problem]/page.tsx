import { getProblem, getProblems } from "@/shared/api/catalog";
import { problemPath } from "@/features/practice/catalog";
import { ProblemPage } from "@/features/practice/ProblemPage";

type Props = { params: Promise<{ track: string; problem: string }> };

export async function generateMetadata({ params }: Props) {
  const { track, problem: id } = await params;
  const { problem } = await getProblem(track, id);
  return {
    title: problem.title + " | Practice",
    description: problem.task,
    alternates: { canonical: problemPath(problem) },
  };
}

export default async function Page({ params }: Props) {
  const { track, problem: id } = await params;
  const [{ problem, exercise }, list] = await Promise.all([getProblem(track, id), getProblems()]);
  const siblings = list.filter(p => p.track === track);
  const index = siblings.findIndex(p => p.id === id);
  const links = siblings.map(p => ({ id: p.id, href: problemPath(p), title: p.title }));
  return <ProblemPage key={problem.id} problem={problem} exercise={exercise} index={index} links={links} />;
}
