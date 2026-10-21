"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/shared/ui/button";
import { 
  ArrowRight, 
  Coffee, 
  Terminal, 
  Cpu, 
  Briefcase, 
  CheckCircle2, 
  Layers, 
  Copy, 
  Check, 
  ShieldCheck,
  Sparkles
} from "lucide-react";
import Link from "next/link";

type CodeTab = "records" | "threads" | "zgc";

const codeSnippets: Record<CodeTab, { title: string; subtitle: string; language: string; code: string; highlight: string }> = {
  records: {
    title: "Java 21 · Modern Syntax",
    subtitle: "Exhaustive Pattern Matching & Sealed Hierarchies",
    language: "java",
    highlight: "JEP 440 & JEP 441",
    code: `// Modern Java 21 LTS — Exhaustive Pattern Matching
public sealed interface Payment permits Upi, Card, GiftCard {}

public String process(Payment payment) {
    return switch (payment) {
        case Upi(var id, var vpa)   -> "Instant transfer via " + vpa;
        case Card(var num, var exp) -> "Authorizing secure card: " + num;
        case GiftCard(var code)     -> "Applying voucher claim: " + code;
    };
}`,
  },
  threads: {
    title: "Spring Boot 3 · Concurrency",
    subtitle: "Project Loom Virtual Threads for High-Scale I/O",
    language: "java",
    highlight: "JEP 444 (Virtual Threads)",
    code: `// Enable Virtual Threads in Spring Boot 3.3+
@Bean
public TomcatProtocolHandlerCustomizer<?> protocolHandler() {
    return protocolHandler -> protocolHandler.setExecutor(
        Executors.newVirtualThreadPerTaskExecutor()
    );
}
// Handles 100,000+ concurrent connections with zero thread exhaustion`,
  },
  zgc: {
    title: "JVM Runtime · Low Latency",
    subtitle: "Generational ZGC Configuration for Sub-Millisecond Pauses",
    language: "bash",
    highlight: "JEP 439 (Generational ZGC)",
    code: `# Production Low-Latency JVM Configuration
java -XX:+UseZGC \\
     -XX:+ZGenerational \\
     -XX:SoftMaxHeapSize=16G \\
     -Xms8G -Xmx16G \\
     -jar enterprise-service.jar
# Guarantees sub-millisecond GC pause times under high allocation`,
  },
};

export function HeroSection() {
  const [activeTab, setActiveTab] = useState<CodeTab>("records");
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(codeSnippets[activeTab].code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-24 sm:pt-28 pb-16">
      {/* Background */}
      <div className="absolute inset-0 bg-background" />

      {/* Subtle grid pattern matching existing design system */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,oklch(0.48_0.13_175_/_0.18)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.48_0.13_175_/_0.18)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,oklch(0.72_0.13_175_/_0.22)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.72_0.13_175_/_0.22)_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_90%_85%_at_50%_30%,#000_80%,transparent_100%)] pointer-events-none" />

      <div className="relative container-page max-w-6xl mx-auto">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-8 shadow-xs">
              <Coffee className="w-3.5 h-3.5 text-primary" />
              <span className="text-[13px] font-semibold text-primary">
                The Open Java Ecosystem & Engineering Platform · OpenJDK 21 LTS
              </span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-3xl sm:text-5xl md:text-6xl lg:text-[62px] font-black tracking-tight text-foreground leading-[1.12] mb-6"
          >
            From Core Java Primitives to{" "}
            <span className="gradient-text">
              High-Throughput JVM Architecture.
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed font-normal"
          >
            The dedicated platform for Java learners mastering algorithms, engineers building distributed Spring Boot microservices, and architects tuning HotSpot JVM runtimes. Completely free and community-driven.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
          >
            <Link href="/courses/java">
              <Button
                size="lg"
                className="h-12 px-7 text-[15px] font-semibold rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 shadow-md shadow-primary/20 transition-all"
              >
                Explore Java Curriculum
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>

            <Link href="/jobs">
              <Button
                size="lg"
                variant="outline"
                className="h-12 px-7 text-[15px] font-semibold rounded-xl border-border bg-card hover:bg-muted text-foreground transition-all"
              >
                <Briefcase className="w-4 h-4 mr-2 text-primary" />
                Active Off-Campus Drives
              </Button>
            </Link>

            <Link href="/courses/dsa">
              <Button
                size="lg"
                variant="outline"
                className="h-12 px-7 text-[15px] font-semibold rounded-xl border-border bg-card hover:bg-muted text-foreground transition-all"
              >
                <Layers className="w-4 h-4 mr-2 text-amber-500" />
                DSA in Java
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* ── Interactive Modern Java Terminal Window ────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="max-w-4xl mx-auto rounded-2xl border border-border bg-card shadow-xl overflow-hidden"
        >
          {/* Terminal Window Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-muted/50 border-b border-border flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
              <span className="ml-2 font-mono text-xs text-muted-foreground flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-primary" />
                <span>gnanadhan-java-ecosystem.java</span>
              </span>
            </div>

            {/* Snippet Switcher Tabs */}
            <div className="flex items-center gap-1 bg-background/80 p-1 rounded-xl border border-border text-xs">
              <button
                type="button"
                onClick={() => setActiveTab("records")}
                className={`px-3 py-1 rounded-lg font-medium transition-all ${
                  activeTab === "records"
                    ? "bg-primary text-primary-foreground font-bold shadow-2xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Core Java 21
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("threads")}
                className={`px-3 py-1 rounded-lg font-medium transition-all ${
                  activeTab === "threads"
                    ? "bg-primary text-primary-foreground font-bold shadow-2xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Virtual Threads
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("zgc")}
                className={`px-3 py-1 rounded-lg font-medium transition-all ${
                  activeTab === "zgc"
                    ? "bg-primary text-primary-foreground font-bold shadow-2xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                JVM Runtime
              </button>
            </div>

            {/* Copy Button */}
            <button
              type="button"
              onClick={handleCopyCode}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              title="Copy snippet"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Snippet Header Info */}
          <div className="px-6 py-3 bg-muted/20 border-b border-border/60 flex items-center justify-between text-xs text-muted-foreground flex-wrap gap-2">
            <div>
              <span className="font-bold text-foreground mr-2">{codeSnippets[activeTab].title}</span>
              <span>— {codeSnippets[activeTab].subtitle}</span>
            </div>
            <span className="font-mono text-[11px] px-2 py-0.5 rounded-md bg-primary/10 text-primary font-semibold">
              {codeSnippets[activeTab].highlight}
            </span>
          </div>

          {/* Code Body */}
          <div className="p-6 bg-card font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto text-foreground/90">
            <pre className="selection:bg-primary/20">
              <code>{codeSnippets[activeTab].code}</code>
            </pre>
          </div>
        </motion.div>

        {/* ── Grounded Proof Bar (No AI Fluff) ───────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-12 pt-8 border-t border-border/60 max-w-4xl mx-auto"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="p-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-foreground">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Zero Course Paywalls</span>
              </div>
              <p className="text-[11px] text-muted-foreground mt-1">100% Free for every learner</p>
            </div>

            <div className="p-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-foreground">
                <Cpu className="w-4 h-4 text-primary shrink-0" />
                <span>Modern OpenJDK Standards</span>
              </div>
              <p className="text-[11px] text-muted-foreground mt-1">Java 17, 21 LTS & beyond</p>
            </div>

            <div className="p-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-foreground">
                <Briefcase className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Curated Off-Campus Drives</span>
              </div>
              <p className="text-[11px] text-muted-foreground mt-1">Direct official apply links</p>
            </div>

            <div className="p-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-foreground">
                <ShieldCheck className="w-4 h-4 text-purple-500 shrink-0" />
                <span>Community Powered</span>
              </div>
              <p className="text-[11px] text-muted-foreground mt-1">Built by & for Java developers</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
