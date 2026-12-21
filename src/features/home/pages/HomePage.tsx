import Link from "next/link";
import { ArrowRight, ArrowUpRight, CodeXml, Layers3 } from "lucide-react";
import { getCourses } from "@/shared/api/catalog";
import { CourseCard } from "@/features/courses/components/course-card";
import { JavaExamples, StartLearning } from "../components/hero";
import { JavaEcosystemTechSection } from "../components/java-ecosystem-tech";
import styles from "./home.module.css";

function HeroBackdrop() {
  return (
    <svg aria-hidden="true" viewBox="0 0 1000 540" preserveAspectRatio="none" className={styles.waves}>
      <defs>
        <linearGradient id="code-wave">
          <stop stopColor="#14b8a6" stopOpacity="0" />
          <stop offset=".26" stopColor="#14b8a6" />
          <stop offset=".56" stopColor="#4684fe" />
          <stop offset="1" stopColor="#9863ed" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#code-wave)" strokeWidth="1">
        {Array.from({ length: 26 }, (_, n) => (
          <path key={n} d={`M0 ${395 + n * 6} C310 ${580 - n * 8}, 460 ${-30 + n * 17}, 710 ${162 + n * 9} S920 ${10 + n * 11}, 1030 ${34 + n * 6}`} />
        ))}
      </g>
    </svg>
  );
}

export async function HomePage() {
  const { backend } = await getCourses();
  const java = backend.find(course => course.slug === "java");
  const lessonCount = backend.reduce((sum, course) => sum + course.lessons.length, 0);

  return (
    <>
      <section className={styles.hero} aria-labelledby="intro">
        <HeroBackdrop />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-2 lg:gap-12 lg:py-20">
          <div>
            <p className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-teal-800 dark:text-cyan-200">
              <Layers3 size={18} aria-hidden /> Java Backend Community
            </p>
            <h1 id="intro" className="mt-5 text-[clamp(2.1rem,9.8vw,4.5rem)] font-bold leading-[1.06] tracking-[-0.055em] lg:text-[clamp(3.25rem,4.85vw,4.5rem)]">
              Learn Java.<br /><span className={styles.headline}>Build backends.</span>
            </h1>
            <p className="mt-5 max-w-[29rem] text-base leading-relaxed text-muted-foreground sm:text-lg">
              Build a library API with Java, Spring Boot and PostgreSQL. Then find out what happens when two readers reserve the last copy.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3 max-[385px]:flex-col max-[385px]:items-stretch">
              {java ? <StartLearning lessons={java.lessons.map(({ slug }) => ({ slug }))} /> :
                <Link href="/courses" className="learning-action">Browse courses <ArrowRight size={18} /></Link>}
              <Link href="/practice/java" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-foreground/20 bg-card px-4 font-semibold transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-4">
                <CodeXml size={18} aria-hidden /> Practice Java
              </Link>
            </div>
          </div>
          <JavaExamples />
        </div>
      </section>

      {backend.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16" aria-labelledby="path">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="path" className="text-3xl font-bold tracking-tight sm:text-4xl">Your backend learning path</h2>
              <p className="mt-2 text-muted-foreground">{lessonCount} free lessons across {backend.length} modules. Start here or browse the full path.</p>
            </div>
            <Link href="/courses" className="inline-flex items-center gap-2 py-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline">
              View all courses <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
          <ol className="grid gap-5 md:grid-cols-3">
            {backend.slice(0, 3).map((course, index) => (
              <li key={course.slug}>
                <CourseCard course={course} step={index + 1} />
              </li>
            ))}
          </ol>
        </section>
      )}

      <JavaEcosystemTechSection />
      <section className="border-t bg-card px-5 py-14 text-center">
        <h2 className="text-3xl font-bold tracking-tight">Preparing for a backend role?</h2>
        <div className="mt-6 flex flex-wrap justify-center gap-5 font-semibold">
          <Link className="learning-action" href="/interview-prep">Interview practice <ArrowRight size={17} /></Link>
          <Link className="inline-flex items-center gap-2 hover:underline" href="/jobs">Explore jobs <ArrowUpRight size={16} /></Link>
        </div>
      </section>
    </>
  );
}
