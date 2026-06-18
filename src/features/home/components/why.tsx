"use client";

import {
  SectionWrapper,
  StaggerContainer,
  StaggerItem,
} from "@/shared/ui/motion-wrapper";
import { SectionHeader } from "@/shared/ui/section-header";
import {
  Sparkles,
  Globe,
  Languages,
  Rocket,
  Wallet,
  Headphones,
} from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "AI Native",
    description:
      "Built from the ground up with AI at its core. Every feature is enhanced by intelligent automation.",
    iconBg: "bg-indigo-500/15 text-indigo-400 border-indigo-500/20",
    iconHover: "group-hover:bg-indigo-500",
  },
  {
    icon: Globe,
    title: "Built for Students",
    description:
      "Designed for modern education systems, compliance standards, and student workflows.",
    iconBg: "bg-blue-500/15 text-blue-400 border-blue-500/20",
    iconHover: "group-hover:bg-blue-500",
  },
  {
    icon: Languages,
    title: "Multi-language Ready",
    description:
      "Support for Hindi, Tamil, Telugu, Kannada, and more. True vernacular access.",
    iconBg: "bg-violet-500/15 text-violet-400 border-violet-500/20",
    iconHover: "group-hover:bg-violet-500",
  },
  {
    icon: Rocket,
    title: "Fast Deployment",
    description:
      "Go live in days, not months. Pre-built templates and guided onboarding.",
    iconBg: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
    iconHover: "group-hover:bg-emerald-500",
  },
  {
    icon: Wallet,
    title: "Affordable Pricing",
    description:
      "Transparent pricing designed for educational institutions. No hidden costs.",
    iconBg: "bg-amber-500/15 text-amber-400 border-amber-500/20",
    iconHover: "group-hover:bg-amber-500",
  },
  {
    icon: Headphones,
    title: "Premium Support",
    description:
      "Dedicated account managers, 24/7 chat, and onsite training available.",
    iconBg: "bg-rose-500/15 text-rose-400 border-rose-500/20",
    iconHover: "group-hover:bg-rose-500",
  },
];

export function WhySection() {
  return (
    <SectionWrapper className="section-padding bg-card/30">
      <div className="container-page">
        <SectionHeader
          badge="Why Gnanadhan"
          title="Why choose"
          gradientText="Gnanadhan"
          subtitle="More than just courses — we're building the complete learning infrastructure to take you from beginner to job-ready."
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
