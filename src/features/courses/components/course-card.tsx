import Link from "next/link";
import { ArrowUpRight, Atom, BookOpen, CodeXml, Coffee, Database, DatabaseZap, Leaf, Network } from "lucide-react";
import type { CourseTrack } from "@/shared/api/catalog";

const artwork = {
  java: { Icon: Coffee, tint: "from-orange-500/15", icon: "from-orange-500 to-rose-600" },
  databases: { Icon: Database, tint: "from-sky-500/15", icon: "from-sky-500 to-blue-700" },
  postgresql: { Icon: DatabaseZap, tint: "from-blue-500/15", icon: "from-blue-500 to-indigo-700" },
  mongodb: { Icon: Leaf, tint: "from-emerald-500/15", icon: "from-emerald-500 to-green-700" },
  "system-design": { Icon: Network, tint: "from-violet-500/15", icon: "from-violet-500 to-purple-700" },
  react: { Icon: Atom, tint: "from-cyan-500/15", icon: "from-cyan-500 to-sky-700" },
  other: { Icon: CodeXml, tint: "from-teal-500/15", icon: "from-teal-500 to-emerald-700" },
};

type Props = {
  course: CourseTrack;
  step?: number;
  progress?: { count: number; href: string; percent: number };
};

export function CourseCard({ course, step, progress }: Props) {
  const key = Object.hasOwn(artwork, course.slug) ? course.slug as keyof typeof artwork : "other";
  const { Icon, tint, icon } = artwork[key];
  const total = course.lessons.length;
  const Heading = step ? "h3" : "h2";

  return (
    <article className="group relative flex h-full min-w-0 flex-col rounded-2xl border bg-card transition-[border-color,box-shadow] hover:border-foreground/25 hover:shadow-md focus-within:border-ring">
      <Link href={"/courses/" + course.slug} className="flex flex-1 flex-col rounded-2xl p-5 focus-visible:outline-2 focus-visible:outline-offset-4 sm:p-6">
        <div className={`-mx-5 -mt-5 flex items-center justify-between rounded-t-2xl bg-linear-to-b ${tint} to-transparent px-5 pb-4 pt-5 sm:-mx-6 sm:-mt-6 sm:px-6 sm:pt-6`}>
          <span className={`grid size-12 place-items-center rounded-2xl bg-linear-to-br ${icon} text-white shadow-sm ring-1 ring-black/5 ring-inset`}>
            <Icon size={24} strokeWidth={1.8} aria-hidden />
          </span>
          {step ? (
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground">Step {String(step).padStart(2, "0")}</span>
          ) : <ArrowUpRight size={20} aria-hidden className="text-muted-foreground" />}
        </div>
        <Heading className="text-xl font-bold tracking-tight">{course.title}</Heading>
        <p className="mt-2 flex-1 text-[15px] leading-6 text-muted-foreground">{course.description}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 border-t pt-4 text-[13px] font-medium">
          <BookOpen size={15} aria-hidden /> {total} {total === 1 ? "lesson" : "lessons"}
          {step ? <ArrowUpRight size={18} className="ml-auto" aria-hidden /> :
            <span className="ml-auto text-muted-foreground">{course.level}</span>}
        </div>
      </Link>
      {progress && progress.count > 0 && (
        <Link href={progress.href} className="mx-5 mb-5 rounded-sm text-sm font-semibold hover:underline sm:mx-6 sm:mb-6">
          <span className="flex justify-between gap-2">
            {progress.count === total ? "Review course" : "Resume learning"}
            <span className="font-normal tabular-nums text-muted-foreground">{progress.count}/{total} complete</span>
          </span>
          <progress className="mt-2 block h-1.5 w-full accent-primary" aria-label={course.title + " progress"} max={100} value={progress.percent} />
        </Link>
      )}
    </article>
  );
}
