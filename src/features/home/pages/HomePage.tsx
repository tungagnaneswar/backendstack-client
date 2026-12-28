import Link from "next/link";
import { ArrowRight, CodeXml, Compass, FileText, Layers3 } from "lucide-react";
import { getCourses } from "@/shared/api/catalog";
import { CourseCard } from "@/features/courses/components/course-card";
import { HomeHeroVisual, StartLearning } from "../components/hero";
import { HomePlayground } from "../components/home-playground";
import { JavaEcosystemTechSection } from "../components/java-ecosystem-tech";
import { HeroEntrance, ScrollReveal, StaggerCard } from "../components/motion-primitives";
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
  const java = backend.find((course) => course.slug === "java");
  const lessonCount = backend.reduce((sum, course) => sum + course.lessons.length, 0);

  return (
    <>
      {/* 1. Focused Hero with Motion Entrance & Live 3D Ecosystem Visual */}
      <section className={styles.hero} aria-labelledby="intro">
        <HeroBackdrop />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 sm:px-8 sm:py-18 lg:grid-cols-2 lg:gap-12 lg:py-22">
          <div>
            <HeroEntrance delay={0}>
              <p className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-teal-800 dark:text-cyan-200">
                <Layers3 size={18} aria-hidden /> Java Backend Community
              </p>
            </HeroEntrance>
            <HeroEntrance delay={0.07}>
              <h1 id="intro" className="mt-5 text-[clamp(2.1rem,9.8vw,4.5rem)] font-bold leading-[1.06] tracking-[-0.055em] lg:text-[clamp(3.25rem,4.85vw,4.5rem)]">
                Learn Java.<br /><span className={styles.headline}>Build backends.</span>
              </h1>
            </HeroEntrance>
            <HeroEntrance delay={0.14}>
              <p className="mt-5 max-w-[30rem] text-base leading-relaxed text-muted-foreground sm:text-lg">
                Master Java, Spring Boot, PostgreSQL, and System Design with interactive browser labs and live AI voice mock interviews.
              </p>
            </HeroEntrance>
            <HeroEntrance delay={0.2}>
              <div className="mt-7 flex flex-wrap items-center gap-3 max-[385px]:flex-col max-[385px]:items-stretch">
                {java ? (
                  <StartLearning lessons={java.lessons.map(({ slug }) => ({ slug }))} />
                ) : (
                  <Link href="/courses" className="learning-action">
                    Browse courses <ArrowRight size={18} />
                  </Link>
                )}
                <Link
                  href="/practice"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-foreground/20 bg-card/90 backdrop-blur-sm px-4 font-semibold transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  <CodeXml size={18} aria-hidden /> Practice in Browser
                </Link>
              </div>
            </HeroEntrance>
          </div>
          <HomeHeroVisual />
        </div>
      </section>

      {/* 2. Guided Curriculum Modules (Staggered Scroll Reveal) */}
      {backend.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20" aria-labelledby="path">
          <ScrollReveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="path" className="text-3xl font-bold tracking-tight sm:text-4xl">
                Your backend learning path
              </h2>
              <p className="mt-2 text-muted-foreground">
                {lessonCount} free lessons across {backend.length} modules. Start here or browse the full path.
              </p>
            </div>
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 py-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
            >
              View all courses <ArrowRight size={16} aria-hidden />
            </Link>
          </ScrollReveal>
          <ol className="grid gap-5 md:grid-cols-3">
            {backend.slice(0, 3).map((course, index) => (
              <li key={course.slug}>
                <StaggerCard index={index} className="h-full">
                  <CourseCard course={course} step={index + 1} />
                </StaggerCard>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* 3. Interactive Product Showcase (Code Lab <-> AI Voice Interviewer) */}
      <HomePlayground />

      {/* 4. Interactive Production Stack Explorer */}
      <JavaEcosystemTechSection />

      {/* 5. Reference Question Bank & Developer Resources (Zero Duplication) */}
      <section className="relative overflow-hidden border-t bg-card px-5 py-16 lg:py-20 text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-44 w-96 rounded-full bg-primary/10 blur-3xl"
        />
        <ScrollReveal className="relative mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Prepare with clarity, not guesswork
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground">
            Review architecture Q&amp;A with worked examples or explore curated tools and engineering references.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3 font-semibold">
            <Link className="learning-action" href="/interview-prep">
              <FileText size={17} aria-hidden /> Question Bank <ArrowRight size={17} />
            </Link>
            <Link
              href="/resources"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border bg-background px-5 text-sm font-semibold hover:bg-muted transition-colors"
            >
              <Compass size={17} className="text-primary" aria-hidden /> Developer Resources
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
