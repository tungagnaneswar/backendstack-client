"use client";

import {
  SectionWrapper,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/motion-wrapper";
import {
  Sparkles,
  Globe,
  Languages,
  Rocket,
  IndianRupee,
  Headphones,
} from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "AI Native",
    description:
      "Built from the ground up with AI at its core. Every feature is enhanced by intelligent automation.",
  },
  {
    icon: Globe,
    title: "Built for India",
    description:
      "Designed for Indian education systems, compliance standards, and local workflows.",
  },
  {
    icon: Languages,
    title: "Multi-language Ready",
    description:
      "Support for Hindi, Tamil, Telugu, Kannada, and more. True vernacular access.",
  },
  {
    icon: Rocket,
    title: "Fast Deployment",
    description:
      "Go live in days, not months. Pre-built templates and guided onboarding.",
  },
  {
    icon: IndianRupee,
    title: "Affordable Pricing",
    description:
      "Transparent pricing designed for Indian institutions. No hidden costs.",
  },
  {
    icon: Headphones,
    title: "Premium Support",
    description:
      "Dedicated account managers, 24/7 chat, and onsite training available.",
  },
];

export function WhySection() {
  return (
    <SectionWrapper className="py-24 lg:py-32 bg-neutral-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
          <p className="text-[13px] font-semibold text-neutral-400 uppercase tracking-widest mb-3">
            Why Gnanadhan
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-neutral-900 tracking-tight mb-4">
            Built different,{" "}
            <span className="text-neutral-400">built better</span>
          </h2>
          <p className="text-[16px] text-neutral-500 leading-relaxed">
            We're not another EdTech tool. We're building the infrastructure
            layer for education in India.
          </p>
        </div>

        <StaggerContainer
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          staggerDelay={0.08}
        >
          {features.map((feature) => (
            <StaggerItem key={feature.title}>
              <div className="group p-7 rounded-2xl bg-white border border-neutral-200/60 hover:border-neutral-300/80 hover:shadow-lg hover:shadow-neutral-900/[0.03] transition-all duration-400">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-neutral-100 group-hover:bg-neutral-900 transition-colors duration-300 mb-5">
                  <feature.icon className="w-5 h-5 text-neutral-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-[16px] font-semibold text-neutral-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-[14px] text-neutral-500 leading-relaxed">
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
