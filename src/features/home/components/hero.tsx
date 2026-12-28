"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Copy, FileCode2, Terminal } from "lucide-react";
import { useProgress } from "@/shared/hooks/useProgress";
import { courseProgress } from "@/shared/lib/progress";
import { OrbParticleCanvas } from "@/features/onboarding/components/OrbParticleCanvas";
import type { OrbShape } from "@/features/onboarding/types";

const examples = [
  {
    label: "Records", file: "User.java",
    code: `public record User(long id, String name) {
    public static void main(String[] args) {
        var user = new User(1L, "Ada");
        System.out.println(user.name());
    }
}`,
    note: "user.name() reads the name stored in the record. This program prints Ada.",
  },
  {
    label: "Threads", file: "Worker.java",
    code: `public class Worker {
    public static void main(String[] args)
            throws InterruptedException {
        var task = Thread.startVirtualThread(
            () -> System.out.println("Ready")
        );
        task.join();
    }
}`,
    note: "The main thread waits for the virtual thread to finish before the program exits.",
  },
  {
    label: "ZGC", file: "Terminal",
    code: `java -XX:+UseZGC \\
     -Xlog:gc \\
     -version`,
    note: "Run this command in a Unix shell to start the JVM with ZGC and print garbage collector logs.",
  },
];

export function StartLearning({ lessons }: { lessons: { slug: string }[] }) {
  const { progress } = useProgress();
  const { count, total, href } = courseProgress({ slug: "java", lessons }, progress.completedLessons);
  return (
    <Link href={href} className="learning-action">
      {count === total ? "Review Java" : count ? "Resume Java" : "Start with Java"}
      <ArrowRight size={18} aria-hidden />
    </Link>
  );
}

function highlightedLine(line: string) {
  const tokens = line.split(/(\b(?:public|class|record|long|static|void|var|new|throws|java|[A-Z]\w*|\d+L?)\b|"[^"]*"|\w+(?=\())/g);
  return tokens.map((token, i) => {
    if (i % 2 === 0) return token;
    let color = "text-violet-300";
    if (/^["0-9]/.test(token)) color = "text-amber-200";
    else if (/^[A-Z]/.test(token)) color = "text-teal-200";
    else if (tokens[i + 1]?.startsWith("(")) color = "text-sky-300";
    return <span key={i} className={color}>{token}</span>;
  });
}

const HERO_MODELS: Array<{ label: string; shape: OrbShape; href: string }> = [
  { label: "Core Java", shape: "javaCup", href: "/courses/java" },
  { label: "Spring Boot", shape: "springHex", href: "/courses/java/spring-boot-rest-api" },
  { label: "Kafka", shape: "orbit", href: "/courses/system-design/message-queues-and-microservices" },
  { label: "Databases", shape: "rings", href: "/courses/databases" },
  { label: "System Design", shape: "globe", href: "/courses/system-design" },
];

export function HomeHeroVisual() {
  const [index, setIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_MODELS.length);
    }, 4500);
    return () => clearInterval(id);
  }, [autoPlay]);

  const current = HERO_MODELS[index] ?? HERO_MODELS[0];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 14 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex flex-col items-center justify-center min-w-0"
    >
      <div className="w-full h-[340px] sm:h-[420px] lg:h-[450px]">
        <OrbParticleCanvas shape={current.shape} appearance="adaptive" />
      </div>

      <div className="mt-1 inline-flex items-center gap-3 rounded-full border border-border/70 bg-card/80 backdrop-blur-md px-3 py-1.5 shadow-sm">
        <button
          type="button"
          aria-label="Previous 3D model"
          onClick={() => {
            setAutoPlay(false);
            setIndex((prev) => (prev - 1 + HERO_MODELS.length) % HERO_MODELS.length);
          }}
          className="w-7 h-7 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
        </button>

        <div className="flex items-center gap-1.5">
          {HERO_MODELS.map((item, i) => (
            <button
              key={item.label}
              type="button"
              aria-label={`Show ${item.label}`}
              onClick={() => {
                setAutoPlay(false);
                setIndex(i);
              }}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                i === index
                  ? "w-5 bg-primary"
                  : "w-1.5 bg-foreground/25 hover:bg-foreground/45"
              }`}
            />
          ))}
        </div>

        <Link
          href={current.href}
          className="text-xs font-semibold text-foreground hover:text-primary transition-colors px-1.5"
        >
          {current.label}
        </Link>

        <button
          type="button"
          aria-label="Next 3D model"
          onClick={() => {
            setAutoPlay(false);
            setIndex((prev) => (prev + 1) % HERO_MODELS.length);
          }}
          className="w-7 h-7 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
        >
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </motion.div>
  );
}

export function JavaExamples() {
  const [active, setActive] = useState(0);
  const [status, setStatus] = useState("");
  const example = examples[active];
  async function copy() {
    try {
      await navigator.clipboard.writeText(example.code);
      setStatus("Copied");
    } catch {
      setStatus("Select the code to copy it manually.");
    }
  }
  return (
    <div className="min-w-0 rounded-[22px] border border-white/70 bg-linear-to-br from-white/90 via-white/40 to-violet-200/40 p-1.5 shadow-[0_18px_55px_-22px_rgba(44,52,107,0.45)] dark:border-white/15 dark:from-white/10 dark:via-white/5 dark:to-violet-300/10">
      <div className="overflow-hidden rounded-2xl bg-[#141923] text-slate-100 dark:bg-[#181818]">
        <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-white/3 px-4 py-3.5 sm:px-5">
          <span className="inline-flex items-center gap-2 font-mono text-[13px]">
            <FileCode2 size={16} className="text-orange-300" aria-hidden />{example.file}
          </span>
          <span className="text-xs font-medium text-neutral-300">Java 21</span>
        </div>
        <div role="group" aria-label="Java examples" className="flex items-center gap-1 border-b border-white/10 px-2 sm:px-3">
          {examples.map((item, index) => (
            <button key={item.label} type="button" aria-pressed={active === index}
              onClick={() => { setActive(index); setStatus(""); }}
              className="relative h-11 px-2 text-[13px] font-medium text-neutral-300 hover:text-white focus-visible:outline-offset-[-3px] aria-pressed:text-cyan-200 sm:px-3">
              {item.label}
              {active === index && (
                <motion.span
                  layoutId="java-example-underline"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  className="absolute inset-x-0 bottom-0 h-0.5 bg-cyan-300"
                />
              )}
            </button>
          ))}
          <button aria-label={"Copy " + example.file} title="Copy example" type="button" onClick={copy}
            className="ml-auto grid size-9 shrink-0 place-items-center rounded-lg text-neutral-300 hover:bg-white/10 hover:text-white">
            {status === "Copied" ? <Check size={17} className="text-teal-200" /> : <Copy size={16} />}
          </button>
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={example.label}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
          >
            <pre tabIndex={0} aria-label={example.file} className="overflow-x-auto whitespace-pre-wrap px-3 py-4 font-mono text-[12px] leading-6 [overflow-wrap:anywhere] sm:min-h-[15.5rem] sm:px-5 sm:text-sm xl:text-[15px]">
              <code>{example.code.split("\n").map((line, index) => (
                <span className="block" key={index}>
                  <span className="mr-4 hidden select-none text-neutral-400 min-[430px]:inline-block" aria-hidden>{index + 1}</span>
                  {highlightedLine(line)}
                </span>
              ))}</code>
            </pre>
            <div className="flex min-h-[4.75rem] items-start gap-3 border-t border-white/10 bg-white/4 px-4 py-4 text-[13px] leading-5 text-neutral-300 sm:px-5 sm:text-sm">
              <Terminal size={17} className="mt-0.5 shrink-0 text-cyan-200" aria-hidden />
              <p aria-live="polite"><span className="font-semibold text-cyan-200">{status && status + " "}</span>{example.note}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
