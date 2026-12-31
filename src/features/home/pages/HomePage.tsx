import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Check, CodeXml, Compass, FileText } from "lucide-react";
import { FaJava } from "react-icons/fa6";
import { SiApachekafka, SiDocker, SiPostgresql, SiRedis, SiSpringboot } from "react-icons/si";
import { getCourses } from "@/shared/api/catalog";
import { StartLearning } from "../components/hero";
import { HomePlayground } from "../components/home-playground";
import { CourseSketch } from "../components/course-sketch";
import styles from "./home.module.css";

const topics = [
  { slug: "java", label: "Java", Icon: FaJava },
  { slug: "spring-boot", label: "Spring Boot", Icon: SiSpringboot },
  { slug: "databases", label: "PostgreSQL", Icon: SiPostgresql },
  { slug: "redis", label: "Redis", Icon: SiRedis },
  { slug: "kafka", label: "Kafka", Icon: SiApachekafka },
  { slug: "devops", label: "Docker", Icon: SiDocker },
];

function PracticeIllustration() {
  return (
    <Link href="/practice/java" aria-label="Open Java practice" className={styles.desk}>
      <Image
        src="/images/java-desk.webp"
        width={1536}
        height={1024}
        sizes="(max-width: 767px) 90vw, (max-width: 1280px) 46vw, 580px"
        preload
        alt=""
      />
      <svg aria-hidden="true" viewBox="0 0 1536 1024">
        <rect className={styles.cursor} x="545" y="360" width="82" height="35" fill="#002111" />
        <g className={styles.output} fill="#77ff9b" fontFamily="monospace" fontWeight="bold" fontSize="78">
          <text x="556" y="368">Hello,</text>
          <text x="556" y="449">World!</text>
        </g>
      </svg>
    </Link>
  );
}

export async function HomePage() {
  const { backend } = await getCourses();
  const path = ["java", "databases", "spring-boot"].flatMap(slug => backend.filter(course => course.slug === slug));
  const java = backend.find((course) => course.slug === "java");
  const lessonCount = backend.reduce((sum, course) => sum + course.lessons.length, 0);
  const availableTopics = topics.filter(({ slug }) => backend.some(course => course.slug === slug));

  return (
    <>
      <section className={styles.hero} aria-labelledby="intro">
        <div>
          <h1 id="intro">
            Learn Java.<br />
            Build <em>backends.<svg aria-hidden="true" viewBox="0 0 355 19" preserveAspectRatio="none">
              <path d="M3 16Q139 -4 351 9Q204 3 99 14" />
            </svg></em>
          </h1>
          <p className={styles.summary}>
            Go from your first line of Java to a working Spring Boot API. Practice Java and SQL in your browser.
          </p>
          <div className={styles.actions}>
            {java ? (
              <StartLearning lessons={java.lessons.map(({ slug }) => ({ slug }))} />
            ) : (
              <Link href="/courses" className="learning-action">
                Browse courses <ArrowRight size={18} aria-hidden />
              </Link>
            )}
            <Link href="/practice" className={styles.secondary}>
              <CodeXml size={19} aria-hidden /> Practice code
            </Link>
          </div>
          <ul className={styles.benefits}>
            {lessonCount > 0 && <li><Check size={17} aria-hidden /> {lessonCount} free lessons</li>}
            <li><Check size={17} aria-hidden /> No setup required</li>
          </ul>
        </div>
        <PracticeIllustration />
      </section>

      {availableTopics.length > 0 && (
        <nav className={styles.topics} aria-label="Courses by technology">
          <div>
            {availableTopics.map(({ slug, label, Icon }) => (
              <Link href={"/courses/" + slug} key={slug}>
                <Icon aria-hidden /> {label}
              </Link>
            ))}
          </div>
        </nav>
      )}

      {path.length > 0 && (
        <section className={styles.path} aria-labelledby="path">
          <div className={styles.pathHeading}>
            <h2 id="path">From Java to a working API</h2>
            <Link href="/courses">View all courses <ArrowRight size={18} aria-hidden /></Link>
          </div>
          <ol className={styles.courses}>
            {path.map((course, index) => (
              <li key={course.slug}>
                <Link href={"/courses/" + course.slug} className={styles.course}>
                  <span className={styles.step}>Step 0{index + 1}</span>
                  <CourseSketch slug={course.slug} />
                  <h3>{course.title}</h3>
                  <p>{course.description}</p>
                  <span className={styles.meta}>
                    <BookOpen size={16} aria-hidden />
                    {course.lessons.length} {course.lessons.length === 1 ? "lesson" : "lessons"}
                    <ArrowUpRight size={20} aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className={styles.build} aria-labelledby="project">
        <div>
          <p className={styles.kicker}>Guided project · Spring Boot &amp; PostgreSQL</p>
          <h2 id="project">Who gets the last copy?</h2>
          <p>Two readers reserve the same book. Build a reservation API that handles competing requests and retries without losing stock.</p>
          <Link href="/project">Start the project <ArrowRight size={18} aria-hidden /></Link>
        </div>
        <div>
          <p className={styles.kicker}>Debugging lab · 5 incidents</p>
          <h2>Why did the API take five seconds?</h2>
          <p>The query took just 80 ms. Read the trace, choose a fix and see what changes when the request runs again.</p>
          <Link href="/debugging">Investigate the slowdown <ArrowRight size={18} aria-hidden /></Link>
        </div>
      </section>

      <HomePlayground />

      <section className={styles.references} aria-labelledby="references">
        <h2 id="references">Preparing for an interview?</h2>
        <p>Talk through a backend design question or look up a concept you want to revisit.</p>
        <div className={styles.actions}>
          <Link className="learning-action" href="/interview-prep">
            <FileText size={17} aria-hidden /> Browse questions
          </Link>
          <Link href="/resources" className={styles.secondary}>
            <Compass size={17} aria-hidden /> Developer resources
          </Link>
        </div>
      </section>
    </>
  );
}
