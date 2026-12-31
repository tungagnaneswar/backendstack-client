import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Clock3 } from "lucide-react";
import type { CourseTrack } from "@/shared/api/catalog";
import { CourseSketch } from "@/features/home/components/course-sketch";
import { category, readingTime } from "../study";
import css from "../courses.module.css";

type Props = {
  course: CourseTrack;
  match?: CourseTrack["lessons"][number];
  progress: { count: number; href: string; percent: number };
};

export function CourseCard({ course, progress, match }: Props) {
  const total = course.lessons.length;
  const time = readingTime(course);
  const href = "/courses/" + course.slug;
  return (
    <article className={css.card} data-group={category(course.slug)}>
      <Link href={href} prefetch={false} className={css.cover}>
        <div className={css.art}>
          <span>{course.level}</span>
          <CourseSketch slug={course.slug} />
        </div>
        <div className={css.cardInfo}>
          <h3>{course.title} <ArrowUpRight size={19} aria-hidden /></h3>
          <p>{course.description}</p>
          <div className={css.facts}>
            <span><BookOpen size={15} aria-hidden />{total} {total === 1 ? "lesson" : "lessons"}</span>
            {time && <span><Clock3 size={15} aria-hidden />{time}</span>}
          </div>
        </div>
      </Link>
      {match ? <Link className={css.match} href={href + "/" + match.slug}>
        <span>{match.title}</span> <ArrowRight size={16} aria-hidden />
      </Link> : progress.count > 0 && (
        <Link href={progress.href} className={css.match}>
          {progress.count === total ? "Review" : "Resume"} · {progress.count}/{total} read
          <ArrowRight size={16} aria-hidden />
        </Link>
      )}
    </article>
  );
}
