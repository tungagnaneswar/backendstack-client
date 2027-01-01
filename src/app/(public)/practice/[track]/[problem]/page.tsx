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
  const { problem, exercise, siblings: navigation } = await getProblem(track, id);
  // Older API instances may still be serving requests during a rolling deploy.
  const siblings = navigation ?? (await getProblems(track)).filter(p => p.track === track);
  const index = siblings.findIndex(p => p.id === id);
  const links = siblings.map(p => ({ id: p.id, href: problemPath({ track: problem.track, id: p.id }), title: p.title }));
  return <ProblemPage key={problem.id} problem={problem} exercise={exercise} index={index} links={links} />;
}
