"use client";

import { CTASection } from "@/features/home/components/cta";
import {
  SectionWrapper,
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/shared/ui/motion-wrapper";
import { Target, Eye, Heart, Lightbulb } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Mission-Driven",
    description:
      "Every feature we build starts with one question: does this improve learning outcomes for students or not?",
    color: "indigo",
  },
  {
    icon: Eye,
    title: "Transparent",
    description:
      "Open pricing, honest communication, and no vendor lock-in. We earn trust by being clear.",
    color: "blue",
  },
  {
    icon: Heart,
    title: "User-First",
    description:
      "We obsess over UX. If it's not intuitive for a first-time user, we rebuild it.",
    color: "rose",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "We invest heavily in R&D. AI isn't a buzzword for us — it's the foundation of everything we ship.",
    color: "amber",
  },
];

const colorClasses = {
  indigo: "bg-indigo-50 text-indigo-600 border-indigo-100 group-hover:bg-indigo-600",
  blue: "bg-blue-50 text-blue-600 border-blue-100 group-hover:bg-blue-600",
  rose: "bg-rose-50 text-rose-600 border-rose-100 group-hover:bg-rose-600",
  amber: "bg-amber-50 text-amber-600 border-amber-100 group-hover:bg-amber-600",
};

const team = [
  {
    name: "Gnaneswar",
    role: "Founder & CEO",
    bio: "Passionate about democratizing education through technology.",
    gradient: "from-indigo-500 to-blue-500",
  },
  {
    name: "Engineering Team",
    role: "Product & Engineering",
    bio: "Building world-class software for students, by students.",
    gradient: "from-violet-500 to-purple-500",
  },
  {
    name: "Growth Team",
    role: "Sales & Marketing",
    bio: "Connecting institutions with the tools they need to succeed.",
    gradient: "from-emerald-500 to-teal-500",
  },
];

const timeline = [
  { year: "2024", event: "Gnanadhan founded with a vision to transform global education", color: "bg-indigo-500" },
  { year: "2024", event: "Launched MVP — career management for 5 pilot colleges", color: "bg-blue-500" },
  { year: "2025", event: "Expanded to school management and student career tools", color: "bg-violet-500" },
  { year: "2025", event: "100+ institutions onboarded across 10 states", color: "bg-emerald-500" },
  { year: "2026", event: "AI-native features launched — tutor, resume builder, assessments", color: "bg-amber-500" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 via-background to-rose-50/30 dark:from-indigo-950/20 dark:via-background dark:to-rose-950/10 -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-3xl">
            <p className="text-[13px] font-bold text-indigo-500 uppercase tracking-widest mb-3">
              About Us
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-foreground tracking-tight mb-6 leading-tight">
              Building the infrastructure for{" "}
              <span className="bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400 bg-clip-text text-transparent">modern education</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl font-medium">
              Gnanadhan (ज्ञानधन) means &ldquo;Knowledge is Wealth.&rdquo; We believe every
              student deserves access to world-class tools to learn,
              grow, and succeed. We&apos;re building the technology to make that
              happen.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Story / Timeline */}
      <SectionWrapper className="py-24 lg:py-32 bg-muted/20 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <h2 className="text-3xl font-black text-foreground tracking-tight mb-6">
                Our Journey
              </h2>
              <p className="text-[17px] text-muted-foreground leading-relaxed mb-8 font-medium">
                What started as a frustration with outdated career processes
                at top colleges has grown into a comprehensive platform
                serving the entire education ecosystem. We&apos;re just getting
                started.
              </p>
              <div className="w-20 h-1.5 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-full" />
            </div>

            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />
              <div className="space-y-10">
                {timeline.map((item, i) => (
                  <div key={i} className="relative pl-12 group">
                    <div className={`absolute left-2.5 top-1.5 w-3.5 h-3.5 rounded-full ${item.color} border-4 border-background shadow-sm transition-transform group-hover:scale-125`} />
                    <span className="text-[12px] font-black text-indigo-500 uppercase tracking-widest">
                      {item.year}
                    </span>
                    <p className="text-[16px] text-foreground mt-2 font-bold leading-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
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
      <SectionWrapper className="py-24 lg:py-32 bg-background border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <p className="text-[13px] font-bold text-indigo-500 uppercase tracking-widest mb-3">
              Our Values
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-foreground tracking-tight">
              What drives us
            </h2>
          </div>

          <StaggerContainer
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
            staggerDelay={0.1}
          >
            {values.map((value) => (
              <StaggerItem key={value.title}>
                <div className="group text-center p-8 rounded-3xl bg-card border border-border hover:shadow-2xl hover:shadow-primary/20 hover:border-primary/40 transition-all duration-300 text-card-foreground">
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl ${colorClasses[value.color as keyof typeof colorClasses]} transition-all duration-300 mb-6 shadow-sm border`}>
                    <value.icon className="w-6 h-6 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {value.title}
                  </h3>
                  <p className="text-[15px] text-muted-foreground leading-relaxed font-medium">
                    {value.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </SectionWrapper>

      {/* Team */}
      <SectionWrapper className="py-24 lg:py-32 bg-muted/20 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <p className="text-[13px] font-bold text-indigo-500 uppercase tracking-widest mb-3">
              Team
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-foreground tracking-tight">
              The people behind Gnanadhan
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {team.map((member) => (
              <div
                key={member.name}
                className="group text-center p-10 rounded-3xl bg-card border border-border hover:shadow-2xl hover:shadow-primary/20 hover:border-primary/40 transition-all duration-500 text-card-foreground"
              >
                <div className={`w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br ${member.gradient} flex items-center justify-center mb-6 shadow-lg shadow-primary/25 group-hover:scale-110 transition-transform`}>
                  <span className="text-2xl font-black text-white">
                    {member.name[0]}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {member.name}
                </h3>
                <p className="text-[14px] font-bold text-indigo-500 dark:text-indigo-400 mb-4 uppercase tracking-wider">
                  {member.role}
                </p>
                <p className="text-[15px] text-muted-foreground leading-relaxed font-medium">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      <CTASection />
    </>
  );
}

