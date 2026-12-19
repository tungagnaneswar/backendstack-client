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
  Building2,
  FileText,
  Target,
  Code2,
  Bot,
  BarChart3,
  TrendingUp,
  UserCheck,
  Award,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/shared/ui/button";
import Link from "next/link";

const productDetails = [
  {
    id: "students",
    title: "For Students",
    subtitle: "Your career launchpad",
    description:
      "From building your first resume to preparing for your dream career — BackendStack equips you with AI-powered tools designed for the modern job market.",
    icon: GraduationCap,
    gradient: "from-blue-600 to-indigo-600",
    shadow: "shadow-primary/25",
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    features: [
      {
        icon: FileText,
        title: "AI Resume Builder",
        description:
          "Generate ATS-friendly resumes tailored to specific job roles with AI suggestions.",
      },
      {
        icon: Target,
        title: "Career Readiness",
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
    id: "colleges",
    title: "For Colleges",
    subtitle: "The career engine",
    description:
      "Transform your career cell with data-driven insights, talent management, and student readiness tracking.",
    icon: Building2,
    gradient: "from-violet-600 to-purple-600",
    shadow: "shadow-primary/25",
    iconBg: "bg-violet-50",
    iconColor: "text-violet-600",
    features: [
      {
        icon: BarChart3,
        title: "Career Dashboard",
        description:
          "Real-time visibility into student progress, skill gaps, and career outcomes.",
      },
      {
        icon: TrendingUp,
        title: "Analytics & Reports",
        description:
          "Comprehensive reports for NAAC, NIRF, and internal reviews.",
      },
      {
        icon: UserCheck,
        title: "Partner Portal",
        description:
          "Self-service partner onboarding, opportunity publishing, and shortlisting.",
      },
      {
        icon: Award,
        title: "Student Rankings",
        description:
          "Skill-based rankings, CGPA tracking, and readiness scoring.",
      },
    ],
  }
];

export default function ProductsPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 via-background to-violet-50/30 dark:from-indigo-950/20 dark:via-background dark:to-violet-950/10 -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <p className="text-[13px] font-bold text-indigo-500 uppercase tracking-widest mb-3">
              Products
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-foreground tracking-tight mb-6 leading-tight">
              Tools for every{" "}
              <span className="bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400 bg-clip-text text-transparent">stakeholder</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed font-medium">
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
          className={`py-24 lg:py-32 border-t border-border ${idx % 2 === 0 ? "bg-background" : "bg-muted/20"
            }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className={idx % 2 !== 0 ? "lg:order-2" : ""}>
                <div
                  className={`inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-gradient-to-br ${product.gradient} mb-8 shadow-lg ${product.shadow}`}
                >
                  <product.icon className="w-8 h-8 text-white" />
                </div>
                <p className="text-[13px] font-bold text-indigo-500 uppercase tracking-widest mb-2">
                  {product.subtitle}
                </p>
                <h2 className="text-3xl lg:text-4xl font-black text-foreground tracking-tight mb-6">
                  {product.title}
                </h2>
                <p className="text-[17px] text-muted-foreground leading-relaxed mb-10 font-medium">
                  {product.description}
                </p>
                <Link href="/contact">
                  <Button className={`h-12 px-8 rounded-2xl bg-gradient-to-r ${product.gradient} text-white text-[15px] font-bold shadow-lg ${product.shadow} hover:scale-105 transition-transform`}>
                    Get Started
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>

              <StaggerContainer
                className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                staggerDelay={0.1}
              >
                {product.features.map((feature) => (
                  <StaggerItem key={feature.title}>
                    <div className="group p-6 rounded-3xl bg-card border border-border hover:shadow-2xl hover:shadow-primary/20 hover:border-primary/40 transition-all duration-400 text-card-foreground">
                      <div className={`w-10 h-10 rounded-xl ${product.iconBg} dark:bg-muted flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                        <feature.icon className={`w-5 h-5 ${product.iconColor}`} />
                      </div>
                      <h3 className="text-[16px] font-bold text-foreground mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-[14px] text-muted-foreground leading-relaxed font-medium">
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
    </>
  );
}

