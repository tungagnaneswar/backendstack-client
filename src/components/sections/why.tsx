"use client";

import {
  SectionWrapper,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/motion-wrapper";
import { SectionHeader } from "@/components/ui/section-header";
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
    color: "indigo",
  },
  {
    icon: Globe,
    title: "Built for Students",
    description:
      "Designed for modern education systems, compliance standards, and student workflows.",
    color: "blue",
  },
  {
    icon: Languages,
    title: "Multi-language Ready",
    description:
      "Support for Hindi, Tamil, Telugu, Kannada, and more. True vernacular access.",
    color: "violet",
  },
  {
    icon: Rocket,
    title: "Fast Deployment",
    description:
      "Go live in days, not months. Pre-built templates and guided onboarding.",
    color: "emerald",
  },
  {
    icon: Wallet,
    title: "Affordable Pricing",
    description:
      "Transparent pricing designed for educational institutions. No hidden costs.",
    color: "amber",
  },
  {
    icon: Headphones,
    title: "Premium Support",
    description:
      "Dedicated account managers, 24/7 chat, and onsite training available.",
    color: "rose",
  },
];

const colorClasses = {
  indigo: "bg-indigo-50 text-indigo-600 border-indigo-100 group-hover:bg-indigo-600",
  blue: "bg-blue-50 text-blue-600 border-blue-100 group-hover:bg-blue-600",
  violet: "bg-violet-50 text-violet-600 border-violet-100 group-hover:bg-violet-600",
  emerald: "bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600",
  amber: "bg-amber-50 text-amber-600 border-amber-100 group-hover:bg-amber-600",
  rose: "bg-rose-50 text-rose-600 border-rose-100 group-hover:bg-rose-600",
};

export function WhySection() {
  return (
    <SectionWrapper className="section-padding bg-slate-50/50">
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
              <div className="group p-8 rounded-[var(--card-radius-lg)] bg-white border border-slate-200/60 hover:border-indigo-200/80 hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-400">
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl ${colorClasses[feature.color as keyof typeof colorClasses]} transition-all duration-300 mb-6 shadow-sm border`}>
                  <feature.icon className="w-6 h-6 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-[15px] text-slate-500 leading-relaxed">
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
