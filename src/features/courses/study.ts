import type { CourseTrack } from "@/shared/api/catalog";
import type { OrbShape } from "@/features/onboarding/types";

export const collections = {
  "Java": ["java", "advanced-java", "jvm", "concurrency", "dsa"],
  "Data": ["databases", "jdbc", "hibernate", "redis"],
  "APIs": ["spring-core", "spring-boot", "spring-security", "rest", "testing"],
  "Systems": ["microservices", "kafka", "lld", "system-design", "devops", "production"],
  "Frontend": ["react"],
};

export function category(slug: string) {
  return Object.entries(collections).find(([, values]) => values.includes(slug))?.[0] ?? "More";
}

const shapes: Record<string, OrbShape> = {
  java: "javaCup", "advanced-java": "javaCup", jvm: "helix", concurrency: "helix", dsa: "lattice",
  "spring-boot": "springHex", "spring-core": "springHex", "spring-security": "springHex",
  databases: "database", hibernate: "database", jdbc: "database", redis: "database",
  "system-design": "globe", kafka: "orbit", microservices: "lattice", rest: "lattice",
  react: "orbit", lld: "lattice",
};
export function modelFor(slug: string): OrbShape { return shapes[slug] ?? "stack"; }

export function duration(minutes: number) {
  return [minutes >= 60 && Math.floor(minutes / 60) + "h", minutes % 60 && minutes % 60 + "m"].filter(Boolean).join(" ");
}

export function readingTime(track: CourseTrack) {
  return duration(track.lessons.reduce((total, lesson) => total + (parseInt(lesson.readTime, 10) || 0), 0));
}

// Start modules at published lesson slugs so edits to a course don't shift the boundaries.
const modules: Record<string, Record<string, string>> = {
  java: {
    java: "Your first Java program", "variables-and-decisions": "Values and decisions",
    "arrays-loops-methods": "Arrays, loops and methods", "oop-concepts-in-java": "Objects and classes",
    "encapsulation-in-java": "Designing types", "string-in-java": "Text, nulls and errors",
    "records-and-equality": "Collections and streams", "parse-date": "Time, identity and files",
    "multithreading-in-java": "Concurrency", "http-request-response": "Build and test the API",
  },
  databases: {
    "introduction-to-sql-databases": "Tables and constraints", "filter-sort-null": "Read and update data",
    "intermediate-sql-joins-aggregations": "Join, group and analyze", "transactions-and-acid": "Consistency and performance",
    "jdbc-and-connection-pools": "Connecting Java to PostgreSQL", "reservation-api-project": "The reservation service",
  },
};

export function chapters(track: CourseTrack) {
  const result: { name: string; start: number; lessons: CourseTrack["lessons"] }[] = [];
  track.lessons.forEach((lesson, index) => {
    const name = modules[track.slug]?.[lesson.slug];
    if (name || !index) result.push({ name: name ?? track.title, start: index, lessons: [] });
    result[result.length - 1].lessons.push(lesson);
  });
  return result;
}

export const goals = [
  { title: "Learn Java", description: "Write a method, then handle duplicates in a playlist.",
    lessons: ["java/first-java-program", "java/variables-and-decisions", "java/arrays-loops-methods", "java/collections-and-generics"],
    task: "Solve a Java exercise", href: "/practice/java/track-order" },
  { title: "Build an API", description: "Protect the last copy of a book when two readers try to reserve it.",
    lessons: ["databases/reservation-schema", "spring-boot/start-lab", "rest/create-contract", "spring-boot/rollback"],
    task: "Build the reservation API", href: "/project" },
  { title: "Debug a service", description: "Trace a slow request and decide which change to make first.",
    lessons: ["production/latency", "databases/jdbc-and-connection-pools", "production/pool-exhaustion"],
    task: "Replay an incident", href: "/debugging" },
];

export function pathFor(courses: CourseTrack[], goal: typeof goals[number]) {
  return goal.lessons.flatMap(key => {
    const [course, slug] = key.split("/");
    const lesson = courses.find(item => item.slug === course)?.lessons.find(item => item.slug === slug);
    return lesson ? [{ ...lesson, key, href: "/courses/" + key }] : [];
  });
}

export function matchingLesson(course: CourseTrack, query: string) {
  const term = query.toLowerCase().trim();
  if (!term) return;
  return course.lessons.find(l => l.title.toLowerCase().includes(term)) ??
    course.lessons.find(l => l.description?.toLowerCase().includes(term));
}
