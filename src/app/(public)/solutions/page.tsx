"use client";

import { CTASection } from "@/features/home/components/cta";
import {
  SectionWrapper,
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/shared/ui/motion-wrapper";
import {
  GraduationCap,
  School,
  Building2,
  TrendingUp,
  Users,
  Globe,
  ArrowRight,
  Check,
} from "lucide-react";
import { Button } from "@/shared/ui/button";
import Link from "next/link";

const solutions = [
  {
    icon: GraduationCap,
    title: "Campus Career Success",
    description:
      "End-to-end career management from skill mapping to job readiness. Automate scheduling, shortlisting, and communication with partners.",
    benefits: [
      "Reduce career prep cycle by 60%",
      "Automated partner management",
      "Real-time outcome tracking",
      "NAAC & NIRF ready reports",
    ],
    color: "indigo",
  },
  {
    icon: School,
    title: "School Digital Transformation",
    description:
      "Modernize school operations with integrated tools for attendance, communication, fees, and academic management.",
    benefits: [
      "Parent satisfaction up 85%",
      "Zero fee collection delays",
      "Paperless administration",
      "Multi-branch support",
    ],
    color: "blue",
  },
  {
    icon: Users,
    title: "Student Career Readiness",
    description:
      "Prepare students for the job market with AI-driven skill assessments, mock interviews, and personalized learning paths.",
    benefits: [
      "3x improvement in interview success",
      "AI-generated skill reports",
      "Industry-aligned curriculum",
      "Company-specific preparation",
    ],
    color: "violet",
  },
  {
    icon: Building2,
    title: "Corporate Training & Hiring",
    description:
      "Build a talent pipeline with campus hiring tools, custom assessments, and continuous learning programs for new hires.",
    benefits: [
      "Reduce hiring costs by 40%",
      "Skills-based candidate matching",
      "Automated assessment workflows",
      "Onboarding program management",
    ],
    color: "emerald",
  },
  {
    icon: TrendingUp,
    title: "Education Analytics",
    description:
      "Data-driven insights to improve institutional performance, track student outcomes, and optimize resource allocation.",
    benefits: [
      "Predictive dropout analytics",
      "Faculty performance dashboards",
      "Revenue optimization",
      "Benchmark against peers",
    ],
    color: "amber",
  },
  {
    icon: Globe,
    title: "Multi-Campus Management",
    description:
      "Manage multiple campuses, branches, or affiliated institutions from a single unified dashboard with role-based access.",
    benefits: [
      "Centralized governance",
      "Branch-wise comparisons",
      "Standardized processes",
      "Scalable architecture",
    ],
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

export default function SolutionsPage() {
  return (
    <>
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 via-background to-violet-50/50 dark:from-indigo-950/20 dark:via-background dark:to-violet-950/10 -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <p className="text-[13px] font-bold text-indigo-500 uppercase tracking-widest mb-3">
              Solutions
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-foreground tracking-tight mb-6 leading-tight">
              Solve real problems,{" "}
              <span className="bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400 bg-clip-text text-transparent">at scale</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed font-medium">
              Whether you&apos;re a school managing 500 students or a
              university network with 50,000 — we have a solution built for
              you.
            </p>
          </FadeIn>
        </div>
      </section>

      <SectionWrapper className="pb-24 lg:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            staggerDelay={0.1}
          >
            {solutions.map((solution) => (
              <StaggerItem key={solution.title}>
                <div className="group h-full rounded-3xl border border-border bg-card p-8 hover:shadow-2xl hover:shadow-primary/20 hover:border-primary/40 transition-all duration-400 text-card-foreground">
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl ${colorClasses[solution.color as keyof typeof colorClasses]} transition-all duration-300 mb-6 shadow-sm border`}>
                    <solution.icon className="w-6 h-6 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {solution.title}
                  </h3>
                  <p className="text-[15px] text-muted-foreground leading-relaxed mb-8">
                    {solution.description}
                  </p>
                  <div className="space-y-3 mb-8">
                    {solution.benefits.map((benefit) => (
                      <div
                        key={benefit}
                        className="flex items-start gap-3"
                      >
                        <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center">
                          <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                        </div>
                        <span className="text-[14px] font-medium text-muted-foreground">
                          {benefit}
                        </span>
                      </div>
                    ))}
                  </div>
                  <Link href="/contact" className="block mt-auto">
                    <Button
                      variant="ghost"
                      className="text-[14px] text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 px-4 -ml-4 h-10 font-bold group/btn"
                    >
                      Learn more
                      <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                    </Button>
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </SectionWrapper>

      <CTASection />
    </>
  );
}

