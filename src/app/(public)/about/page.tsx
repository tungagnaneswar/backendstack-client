import Link from "next/link";

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 pb-20 pt-32 text-lg leading-relaxed">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">About BackendStack</h1>
      <p className="mt-6">We help developers understand what happens between a request reaching a Java service and a response reaching its caller.</p>
      <h2 className="mb-4 mt-10 text-2xl font-bold">What you can study</h2>
      <p>Start with the JVM, classes and interfaces in <Link className="text-primary underline" href="/courses/java">Java programming</Link>. Learn to read and update data with <Link className="text-primary underline" href="/courses/databases">SQL</Link>, then explore caching, queues and scaling in <Link className="text-primary underline" href="/courses/system-design">system design</Link>.</p>
      <h2 className="mb-4 mt-10 text-2xl font-bold">Learning together</h2>
      <p>Every lesson is free to read. If an example is unclear or a lesson needs a correction, <Link className="text-primary underline" href="/feedback">send feedback</Link> with the lesson title and the part that needs work.</p>
    </article>
  );
}
