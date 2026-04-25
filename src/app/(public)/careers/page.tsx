"use client";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import {
  FadeIn,
  SectionWrapper,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/motion-wrapper";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  MapPin,
  Briefcase,
  Heart,
  Zap,
  Globe,
  Coffee,
  BookOpen,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";

const perks = [
  { icon: Heart, title: "Health Insurance", description: "Comprehensive coverage for you and your family" },
  { icon: Zap, title: "Flexible Hours", description: "Work when you're most productive" },
  { icon: Globe, title: "Remote First", description: "Work from anywhere in India" },
  { icon: Coffee, title: "Team Retreats", description: "Quarterly offsites to recharge" },
  { icon: BookOpen, title: "Learning Budget", description: "₹50K/year for courses, conferences, books" },
  { icon: TrendingUp, title: "Equity (ESOPs)", description: "Own a piece of what you're building" },
];

const openings = [
  {
    title: "Senior Full Stack Engineer",
    department: "Engineering",
    location: "Remote (India)",
    type: "Full-time",
    description: "Build and scale our core platform using Next.js, TypeScript, and PostgreSQL.",
  },
  {
    title: "AI/ML Engineer",
    department: "Engineering",
    location: "Hyderabad / Remote",
    type: "Full-time",
    description: "Design and deploy AI models for resume parsing, skill assessment, and personalized learning.",
  },
  {
    title: "Product Designer",
    department: "Design",
    location: "Remote (India)",
    type: "Full-time",
    description: "Own the end-to-end design of our products. We care deeply about craft.",
  },
  {
    title: "Growth Marketing Manager",
    department: "Marketing",
    location: "Hyderabad",
    type: "Full-time",
    description: "Drive user acquisition and brand awareness across campuses in India.",
  },
  {
    title: "Customer Success Lead",
    department: "Operations",
    location: "Hyderabad / Remote",
    type: "Full-time",
    description: "Onboard institutions, drive adoption, and ensure our users get maximum value.",
  },
  {
    title: "Content Writer (EdTech)",
    department: "Marketing",
    location: "Remote (India)",
    type: "Full-time",
    description: "Create compelling content — blog posts, case studies, whitepapers — for our brand.",
  },
];

const departmentColors: Record<string, string> = {
  Engineering: "bg-blue-100 text-blue-700",
  Design: "bg-violet-100 text-violet-700",
  Marketing: "bg-rose-100 text-rose-700",
  Operations: "bg-emerald-100 text-emerald-700",
};

export default function CareersPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="pt-32 pb-20 lg:pt-40 lg:pb-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn className="max-w-3xl">
              <p className="text-[13px] font-semibold text-neutral-400 uppercase tracking-widest mb-3">
                Careers
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 tracking-tight mb-6 leading-tight">
                Help us build the future of{" "}
                <span className="text-neutral-400">Indian education</span>
              </h1>
              <p className="text-lg text-neutral-500 leading-relaxed mb-8">
                We&apos;re a small, ambitious team solving a massive problem.
                If you want to do the most impactful work of your career — while
                having fun — you&apos;ll fit right in.
              </p>
              <a href="#openings">
                <Button className="h-11 px-6 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white text-[14px] font-medium">
                  View Open Positions
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </a>
            </FadeIn>
          </div>
        </section>

        {/* Perks */}
        <SectionWrapper className="py-20 lg:py-28 bg-neutral-50/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight mb-4">
                Why join Gnanadhan?
              </h2>
              <p className="text-[16px] text-neutral-500 leading-relaxed">
                We invest in our people because they build the product our users love.
              </p>
            </div>

            <StaggerContainer
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              staggerDelay={0.08}
            >
              {perks.map((perk) => (
                <StaggerItem key={perk.title}>
                  <div className="group p-6 rounded-2xl bg-white border border-neutral-200/60 hover:shadow-md hover:border-neutral-300 transition-all duration-300">
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-neutral-100 group-hover:bg-neutral-900 transition-colors duration-300 mb-4">
                      <perk.icon className="w-5 h-5 text-neutral-500 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h3 className="text-[15px] font-semibold text-neutral-900 mb-1">
                      {perk.title}
                    </h3>
                    <p className="text-[13px] text-neutral-500">{perk.description}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </SectionWrapper>

        {/* Open Positions */}
        <SectionWrapper id="openings" className="py-24 lg:py-32 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <p className="text-[13px] font-semibold text-neutral-400 uppercase tracking-widest mb-3">
                Open Positions
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight">
                Join the team
              </h2>
            </div>

            <StaggerContainer className="space-y-4" staggerDelay={0.06}>
              {openings.map((job) => (
                <StaggerItem key={job.title}>
                  <Link href="/contact" className="group block">
                    <div className="rounded-2xl border border-neutral-200/60 p-6 hover:shadow-lg hover:border-neutral-300/80 transition-all duration-300">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-[16px] font-semibold text-neutral-900 group-hover:text-neutral-700 transition-colors">
                              {job.title}
                            </h3>
                            <Badge
                              className={`${departmentColors[job.department] || "bg-neutral-100 text-neutral-600"} border-0 text-[11px] font-semibold px-2 py-0.5 rounded-full`}
                            >
                              {job.department}
                            </Badge>
                          </div>
                          <p className="text-[14px] text-neutral-500 mb-3">
                            {job.description}
                          </p>
                          <div className="flex items-center gap-4 text-[13px] text-neutral-400">
                            <span className="flex items-center gap-1.5">
                              <MapPin className="w-3.5 h-3.5" />
                              {job.location}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <Briefcase className="w-3.5 h-3.5" />
                              {job.type}
                            </span>
                          </div>
                        </div>
                        <ArrowRight className="w-5 h-5 text-neutral-300 group-hover:text-neutral-600 group-hover:translate-x-1 transition-all duration-300 flex-shrink-0 hidden sm:block" />
                      </div>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerContainer>

            <div className="mt-12 text-center">
              <p className="text-[14px] text-neutral-500">
                Don&apos;t see a role that fits?{" "}
                <Link
                  href="/contact"
                  className="text-neutral-900 font-medium underline underline-offset-4 hover:text-neutral-700 transition-colors"
                >
                  Send us a general application
                </Link>
              </p>
            </div>
          </div>
        </SectionWrapper>
      </main>
      <Footer />
    </>
  );
}
