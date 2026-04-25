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
  Briefcase,
  FileText,
  Target,
  Code2,
  Bot,
  Users,
  DollarSign,
  MessageSquare,
  Bell,
  BarChart3,
  TrendingUp,
  UserCheck,
  BookOpen,
  ClipboardCheck,
  Award,
  ArrowRight,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const productDetails = [
  {
    id: "students",
    title: "For Students",
    subtitle: "Your career launchpad",
    description:
      "From building your first resume to acing your dream placement — Gnanadhan equips you with AI-powered tools designed for the Indian job market.",
    icon: GraduationCap,
    gradient: "from-blue-600 to-indigo-600",
    features: [
      {
        icon: FileText,
        title: "AI Resume Builder",
        description:
          "Generate ATS-friendly resumes tailored to specific job roles with AI suggestions.",
      },
      {
        icon: Target,
        title: "Placement Preparation",
        description:
          "Mock interviews, aptitude tests, and company-specific prep guides.",
      },
      {
        icon: Code2,
        title: "Coding Assessments",
        description:
          "Practice DSA, system design, and competitive programming with real-time feedback.",
      },
      {
        icon: Bot,
        title: "AI Tutor",
        description:
          "Personalized learning paths and instant doubt resolution powered by AI.",
      },
    ],
  },
  {
    id: "schools",
    title: "For Schools",
    subtitle: "Modern school management",
    description:
      "Digitize your entire school ecosystem. From attendance to parent communication, automate the workflows that matter.",
    icon: School,
    gradient: "from-emerald-600 to-teal-600",
    features: [
      {
        icon: Users,
        title: "Attendance System",
        description:
          "Biometric and app-based attendance with automated notifications.",
      },
      {
        icon: DollarSign,
        title: "Fee Management",
        description:
          "Online payments, receipts, reminders, and financial reports.",
      },
      {
        icon: MessageSquare,
        title: "Parent Communication",
        description:
          "Real-time updates, PTM scheduling, and direct messaging.",
      },
      {
        icon: Bell,
        title: "Digital Notice Board",
        description:
          "Announcements, circulars, and event notifications to all stakeholders.",
      },
    ],
  },
  {
    id: "colleges",
    title: "For Colleges",
    subtitle: "The placement engine",
    description:
      "Transform your placement cell with data-driven insights, recruiter management, and student readiness tracking.",
    icon: Building2,
    gradient: "from-violet-600 to-purple-600",
    features: [
      {
        icon: BarChart3,
        title: "Placement Dashboard",
        description:
          "Real-time visibility into offers, CTCs, company-wise statistics.",
      },
      {
        icon: TrendingUp,
        title: "Analytics & Reports",
        description:
          "Comprehensive reports for NAAC, NIRF, and internal reviews.",
      },
      {
        icon: UserCheck,
        title: "Recruiter Portal",
        description:
          "Self-service recruiter onboarding, JD publishing, and shortlisting.",
      },
      {
        icon: Award,
        title: "Student Rankings",
        description:
          "Skill-based rankings, CGPA tracking, and readiness scoring.",
      },
    ],
  },
  {
    id: "businesses",
    title: "For Businesses",
    subtitle: "Talent at scale",
    description:
      "Find, assess, and train talent with modern tools. Built for companies hiring from campuses and beyond.",
    icon: Briefcase,
    gradient: "from-amber-600 to-orange-600",
    features: [
      {
        icon: BookOpen,
        title: "Training Platform",
        description:
          "Onboarding programs, skill development courses, and certifications.",
      },
      {
        icon: Users,
        title: "Hiring Suite",
        description:
          "Post JDs, schedule interviews, manage candidates end-to-end.",
      },
      {
        icon: ClipboardCheck,
        title: "Assessments",
        description:
          "Custom assessments, coding challenges, and psychometric tests.",
      },
      {
        icon: BarChart3,
        title: "Workforce Analytics",
        description:
          "Track performance, identify skill gaps, and plan L&D initiatives.",
      },
    ],
  },
];

export default function ProductsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="pt-32 pb-20 lg:pt-40 lg:pb-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <FadeIn>
              <p className="text-[13px] font-semibold text-neutral-400 uppercase tracking-widest mb-3">
                Products
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 tracking-tight mb-6">
                Tools for every{" "}
                <span className="text-neutral-400">stakeholder</span>
              </h1>
              <p className="text-lg text-neutral-500 max-w-2xl mx-auto leading-relaxed">
                Modular, powerful products that work independently or together as a
                complete education operating system.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* Product Sections */}
        {productDetails.map((product, idx) => (
          <SectionWrapper
            key={product.id}
            className={`py-20 lg:py-28 ${
              idx % 2 === 0 ? "bg-white" : "bg-neutral-50/50"
            }`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className={idx % 2 !== 0 ? "lg:order-2" : ""}>
                  <div
                    className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${product.gradient} mb-6`}
                  >
                    <product.icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-[13px] font-semibold text-neutral-400 uppercase tracking-widest mb-2">
                    {product.subtitle}
                  </p>
                  <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 tracking-tight mb-4">
                    {product.title}
                  </h2>
                  <p className="text-[16px] text-neutral-500 leading-relaxed mb-8">
                    {product.description}
                  </p>
                  <Link href="/contact">
                    <Button className="h-11 px-6 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white text-[14px] font-medium">
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>

                <StaggerContainer
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                  staggerDelay={0.1}
                >
                  {product.features.map((feature) => (
                    <StaggerItem key={feature.title}>
                      <div className="p-5 rounded-2xl bg-white border border-neutral-200/60 hover:shadow-md hover:border-neutral-300/80 transition-all duration-300">
                        <feature.icon className="w-5 h-5 text-neutral-400 mb-3" />
                        <h3 className="text-[15px] font-semibold text-neutral-900 mb-1.5">
                          {feature.title}
                        </h3>
                        <p className="text-[13px] text-neutral-500 leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </div>
            </div>
          </SectionWrapper>
        ))}

        <CTASection />
      </main>
      <Footer />
    </>
  );
}
