"use client";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CTASection } from "@/components/sections/cta";
import {
  SectionWrapper,
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/motion-wrapper";
import { Target, Eye, Heart, Lightbulb } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Mission-Driven",
    description:
      "Every feature we build starts with one question: does this improve learning outcomes for students in India?",
  },
  {
    icon: Eye,
    title: "Transparent",
    description:
      "Open pricing, honest communication, and no vendor lock-in. We earn trust by being clear.",
  },
  {
    icon: Heart,
    title: "User-First",
    description:
      "We obsess over UX. If it's not intuitive for a first-time user, we rebuild it.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "We invest heavily in R&D. AI isn't a buzzword for us — it's the foundation of everything we ship.",
  },
];

const team = [
  {
    name: "Gnaneswar",
    role: "Founder & CEO",
    bio: "Passionate about democratizing education through technology.",
  },
  {
    name: "Engineering Team",
    role: "Product & Engineering",
    bio: "Building world-class software from India, for India.",
  },
  {
    name: "Growth Team",
    role: "Sales & Marketing",
    bio: "Connecting institutions with the tools they need to succeed.",
  },
];

const timeline = [
  { year: "2024", event: "Gnanadhan founded with a vision to transform Indian education" },
  { year: "2024", event: "Launched MVP — placement management for 5 pilot colleges" },
  { year: "2025", event: "Expanded to school management and student career tools" },
  { year: "2025", event: "100+ institutions onboarded across 10 states" },
  { year: "2026", event: "AI-native features launched — tutor, resume builder, assessments" },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="pt-32 pb-20 lg:pt-40 lg:pb-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn className="max-w-3xl">
              <p className="text-[13px] font-semibold text-neutral-400 uppercase tracking-widest mb-3">
                About Us
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 tracking-tight mb-6 leading-tight">
                Building the infrastructure for{" "}
                <span className="text-neutral-400">India&apos;s education</span>
              </h1>
              <p className="text-lg text-neutral-500 leading-relaxed max-w-2xl">
                Gnanadhan (ज्ञानधन) means &ldquo;Knowledge is Wealth.&rdquo; We believe every
                student in India deserves access to world-class tools to learn,
                grow, and succeed. We&apos;re building the technology to make that
                happen.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* Story / Timeline */}
        <SectionWrapper className="py-24 lg:py-32 bg-neutral-50/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              <div>
                <h2 className="text-3xl font-bold text-neutral-900 tracking-tight mb-6">
                  Our Journey
                </h2>
                <p className="text-[16px] text-neutral-500 leading-relaxed mb-8">
                  What started as a frustration with outdated placement processes
                  at Indian colleges has grown into a comprehensive platform
                  serving the entire education ecosystem. We&apos;re just getting
                  started.
                </p>
              </div>

              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-px bg-neutral-200" />
                <div className="space-y-8">
                  {timeline.map((item, i) => (
                    <div key={i} className="relative pl-12">
                      <div className="absolute left-2.5 top-1.5 w-3 h-3 rounded-full bg-neutral-900 border-2 border-white" />
                      <span className="text-[12px] font-semibold text-neutral-400 uppercase tracking-wider">
                        {item.year}
                      </span>
                      <p className="text-[15px] text-neutral-700 mt-1">
                        {item.event}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </SectionWrapper>

        {/* Values */}
        <SectionWrapper className="py-24 lg:py-32 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-[13px] font-semibold text-neutral-400 uppercase tracking-widest mb-3">
                Our Values
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight">
                What drives us
              </h2>
            </div>

            <StaggerContainer
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
              staggerDelay={0.1}
            >
              {values.map((value) => (
                <StaggerItem key={value.title}>
                  <div className="group text-center p-8 rounded-2xl border border-neutral-200/60 hover:shadow-lg hover:border-neutral-300 transition-all duration-300">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-neutral-100 group-hover:bg-neutral-900 transition-colors duration-300 mb-5">
                      <value.icon className="w-5 h-5 text-neutral-600 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h3 className="text-[16px] font-semibold text-neutral-900 mb-2">
                      {value.title}
                    </h3>
                    <p className="text-[14px] text-neutral-500 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </SectionWrapper>

        {/* Team */}
        <SectionWrapper className="py-24 lg:py-32 bg-neutral-50/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-[13px] font-semibold text-neutral-400 uppercase tracking-widest mb-3">
                Team
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight">
                The people behind Gnanadhan
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
              {team.map((member) => (
                <div
                  key={member.name}
                  className="text-center p-8 rounded-2xl bg-white border border-neutral-200/60 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-neutral-200 to-neutral-300 flex items-center justify-center mb-4">
                    <span className="text-xl font-bold text-neutral-500">
                      {member.name[0]}
                    </span>
                  </div>
                  <h3 className="text-[16px] font-semibold text-neutral-900 mb-1">
                    {member.name}
                  </h3>
                  <p className="text-[13px] text-neutral-400 mb-3">
                    {member.role}
                  </p>
                  <p className="text-[14px] text-neutral-500 leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </SectionWrapper>

        <CTASection />
      </main>
      <Footer />
    </>
  );
}
