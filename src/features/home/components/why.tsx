"use client";

import {
  SectionWrapper,
  StaggerContainer,
  StaggerItem,
} from "@/shared/ui/motion-wrapper";
import { SectionHeader } from "@/shared/ui/section-header";
import {
  BookOpen,
  Code2,
  CheckCircle2,
  Briefcase,
  Sparkles,
  GraduationCap,
} from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Zero Paywalls, Open Access",
    description:
      "Democratizing computer science and Java engineering. Every curriculum, deep-dive article, and architectural guide is 100% free.",
    iconBg: "bg-teal-500/10 text-teal-700 dark:text-teal-300 border-teal-500/20",
    iconHover: "group-hover:bg-primary group-hover:text-primary-foreground",
  },
  {
    icon: Code2,
    title: "Modern OpenJDK Standards",
    description:
      "Built around Java 17 and 21 LTS. Learn modern idioms including Records, Sealed Types, Pattern Matching, and Virtual Threads.",
    iconBg: "bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/20",
    iconHover: "group-hover:bg-sky-600 group-hover:text-white",
  },
  {
    icon: CheckCircle2,
    title: "Production System Architectures",
    description:
      "Beyond basic syntax: study distributed Spring Boot microservices, asynchronous event streaming with Kafka, and caching.",
    iconBg: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20",
    iconHover: "group-hover:bg-emerald-600 group-hover:text-white",
  },
  {
    icon: Briefcase,
    title: "Verified Off-Campus Drives",
    description:
      "Direct links to official career portals and verified social hiring leads for 2024, 2025, and 2026 engineering batches.",
    iconBg: "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20",
    iconHover: "group-hover:bg-amber-600 group-hover:text-white",
  },
  {
    icon: Sparkles,
    title: "HotSpot & Runtime Internals",
    description:
      "Understand what happens beneath the bytecode: JIT tiered compilation (C1/C2), inlining heuristics, and low-pause ZGC tuning.",
    iconBg: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
    iconHover: "group-hover:bg-purple-600 group-hover:text-white",
  },
  {
    icon: GraduationCap,
    title: "Community Powered Ecosystem",
    description:
      "Sustained through community feedback, topic requests, and voluntary student & developer sponsorships.",
    iconBg: "bg-teal-500/10 text-teal-700 dark:text-teal-300 border-teal-500/20",
    iconHover: "group-hover:bg-primary group-hover:text-primary-foreground",
  },
];

export function WhySection() {
  return (
    <SectionWrapper className="section-padding bg-card/30">
      <div className="container-page">
        <SectionHeader
          badge="Engineering Philosophy"
          title="Built for depth, clarity &"
          gradientText="production reality"
          subtitle="No superficial video fluff or generic marketing slides. Only structured mental models, verifiable source code, and battle-tested architectures."
        />

        <StaggerContainer
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          staggerDelay={0.08}
        >
          {features.map((feature) => (
            <StaggerItem key={feature.title}>
              <div className="group p-8 rounded-[var(--card-radius-lg)] bg-card border border-border hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 transition-all duration-400">
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl ${feature.iconBg} ${feature.iconHover} transition-all duration-300 mb-6 shadow-sm border`}>
                  <feature.icon className="w-6 h-6 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-[15px] text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </SectionWrapper>
  );
}
