"use client";

import { 
  SectionWrapper, 
  StaggerContainer, 
  StaggerItem 
} from "@/shared/ui/motion-wrapper";
import { SectionHeader } from "@/shared/ui/section-header";
import { 
  GraduationCap, 
  Server, 
  Cpu, 
  ArrowRight, 
  CheckCircle2, 
  Code2, 
  Layers, 
  Network, 
  Zap, 
  ExternalLink 
} from "lucide-react";
import Link from "next/link";

const tracks = [
  {
    id: "learners",
    audience: "For Learners & College Students",
    badge: "Foundation to Job-Ready",
    badgeColor: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
    title: "Java Foundations & DSA",
    description:
      "Master object-oriented programming, modern Java 21 syntax, collections, multi-threading, and interview-proven Data Structures & Algorithms.",
    icon: GraduationCap,
    iconBg: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20",
    topics: [
      "Core Java 21 (OOP, Exceptions, Generics, Streams)",
      "Java Collections Framework Internals",
      "DSA in Java (Arrays, Trees, Graphs, DP)",
      "Technical Campus & Off-Campus Interview Prep",
    ],
    ctaText: "Start Core Java",
    ctaLink: "/courses/java",
    accentBorder: "hover:border-blue-500/40",
  },
  {
    id: "engineers",
    audience: "For Software Engineers & Backend Developers",
    badge: "Production & Scale",
    badgeColor: "bg-primary/10 text-primary border-primary/20",
    title: "Enterprise & Cloud-Native Java",
    description:
      "Architect resilient backend microservices using Spring Boot 3.3, Spring Security 6, Kafka event streaming, and Project Loom virtual threads.",
    icon: Server,
    iconBg: "bg-primary/10 text-primary border border-primary/20",
    topics: [
      "Spring Boot 3.3 & Spring Cloud Microservices",
      "Project Loom: Virtual Threads & High-Throughput I/O",
      "Event-Driven Architectures with Apache Kafka",
      "Distributed Caching, Redis, and JPA / Hibernate",
    ],
    ctaText: "Explore System Design",
    ctaLink: "/courses/system-design",
    accentBorder: "hover:border-primary/50",
  },
  {
    id: "researchers",
    audience: "For Architects, Researchers & Lead Devs",
    badge: "JVM Internals & OpenJDK",
    badgeColor: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
    title: "JVM Runtime & OpenJDK Systems",
    description:
      "Deep dive into HotSpot JIT tiered compilation, sub-millisecond Generational ZGC tuning, GraalVM AOT native images, and OpenJDK JEPs.",
    icon: Cpu,
    iconBg: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20",
    topics: [
      "HotSpot JIT: C1 / C2 Compilation & Inlining Mechanics",
      "Garbage Collection: Generational ZGC & Shenandoah",
      "GraalVM Native Image Ahead-of-Time Binaries",
      "OpenJDK JEPs: Valhalla, Panama (FFM), Leyden",
    ],
    ctaText: "Read In-Depth Articles",
    ctaLink: "/articles",
    accentBorder: "hover:border-purple-500/40",
  },
];

export function JavaTracksSection() {
  return (
    <SectionWrapper className="section-padding bg-muted/20 border-t border-border">
      <div className="container-page max-w-7xl mx-auto">
        <SectionHeader
          badge="Tailored Engineering Depth"
          title="Engineered for every tier of the"
          gradientText="Java Ecosystem"
          subtitle="Whether you are writing your first class, scaling distributed enterprise microservices, or analyzing HotSpot bytecode compilation."
        />

        <StaggerContainer
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8"
          staggerDelay={0.08}
        >
          {tracks.map((track) => (
            <StaggerItem key={track.id} className="h-full">
              <div
                className={`p-7 sm:p-8 rounded-2xl bg-card border border-border shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between h-full ${track.accentBorder}`}
              >
                <div>
                  {/* Top Badge & Icon */}
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${track.iconBg}`}
                    >
                      <track.icon className="w-6 h-6" />
                    </div>
                    <span
                      className={`text-[11px] font-bold px-3 py-1 rounded-full border ${track.badgeColor}`}
                    >
                      {track.badge}
                    </span>
                  </div>

                  {/* Audience & Title */}
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground block mb-1">
                    {track.audience}
                  </span>
                  <h3 className="text-xl font-black text-foreground tracking-tight mb-3">
                    {track.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-muted-foreground leading-relaxed mb-6 font-normal">
                    {track.description}
                  </p>

                  {/* Key Modules List */}
                  <div className="space-y-2.5 pt-4 border-t border-border/60 mb-8">
                    {track.topics.map((topic, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2.5 text-xs text-foreground/90 font-medium"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                        <span>{topic}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card CTA */}
                <div>
                  <Link
                    href={track.ctaLink}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-muted hover:bg-primary hover:text-primary-foreground text-foreground text-xs font-bold transition-all duration-200 border border-border group"
                  >
                    <span>{track.ctaText}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </SectionWrapper>
  );
}
