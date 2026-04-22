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
import { Button } from "@/components/ui/button";
import Link from "next/link";

const solutions = [
  {
    icon: GraduationCap,
    title: "Campus Placement Automation",
    description:
      "End-to-end placement management from job posting to offer letter. Automate scheduling, shortlisting, and communication with recruiters.",
    benefits: [
      "Reduce placement cycle by 60%",
      "Automated recruiter management",
      "Real-time offer tracking",
      "NAAC & NIRF ready reports",
    ],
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
  },
];

export default function SolutionsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="pt-32 pb-20 lg:pt-40 lg:pb-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <FadeIn>
              <p className="text-[13px] font-semibold text-neutral-400 uppercase tracking-widest mb-3">
                Solutions
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 tracking-tight mb-6">
                Solve real problems,{" "}
                <span className="text-neutral-400">at scale</span>
              </h1>
              <p className="text-lg text-neutral-500 max-w-2xl mx-auto leading-relaxed">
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
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              staggerDelay={0.1}
            >
              {solutions.map((solution) => (
                <StaggerItem key={solution.title}>
                  <div className="group h-full rounded-2xl border border-neutral-200/60 bg-white p-8 hover:shadow-xl hover:shadow-neutral-900/[0.04] hover:border-neutral-300/80 transition-all duration-400">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-neutral-100 group-hover:bg-neutral-900 transition-colors duration-300 mb-6">
                      <solution.icon className="w-5 h-5 text-neutral-600 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h3 className="text-lg font-semibold text-neutral-900 mb-3">
                      {solution.title}
                    </h3>
                    <p className="text-[14px] text-neutral-500 leading-relaxed mb-6">
                      {solution.description}
                    </p>
                    <div className="space-y-2.5">
                      {solution.benefits.map((benefit) => (
                        <div
                          key={benefit}
                          className="flex items-start gap-2.5"
                        >
                          <Check className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                          <span className="text-[13px] text-neutral-600">
                            {benefit}
                          </span>
                        </div>
                      ))}
                    </div>
                    <Link href="/contact" className="block mt-8">
                      <Button
                        variant="ghost"
                        className="text-[13px] text-neutral-500 hover:text-neutral-900 p-0 h-auto font-medium group/btn"
                      >
                        Learn more
                        <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover/btn:translate-x-1" />
                      </Button>
                    </Link>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </SectionWrapper>

        <CTASection />
      </main>
      <Footer />
    </>
  );
}
