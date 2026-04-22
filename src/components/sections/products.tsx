"use client";

import {
  SectionWrapper,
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
} from "lucide-react";
import Link from "next/link";

const products = [
  {
    title: "For Students",
    description:
      "Everything you need to build skills, ace placements, and launch your career.",
    icon: GraduationCap,
    color: "from-blue-50 to-indigo-50",
    iconColor: "text-blue-600",
    iconBg: "bg-blue-100",
    features: [
      { icon: FileText, label: "AI Resume Builder" },
      { icon: Target, label: "Placement Prep" },
      { icon: Code2, label: "Coding Assessments" },
      { icon: Bot, label: "AI Tutor" },
    ],
  },
  {
    title: "For Schools",
    description:
      "Digitize operations and create a seamless experience for parents and teachers.",
    icon: School,
    color: "from-emerald-50 to-teal-50",
    iconColor: "text-emerald-600",
    iconBg: "bg-emerald-100",
    features: [
      { icon: Users, label: "Attendance System" },
      { icon: DollarSign, label: "Fee Management" },
      { icon: MessageSquare, label: "Parent Communication" },
      { icon: Bell, label: "Notice Board" },
    ],
  },
  {
    title: "For Colleges",
    description:
      "Transform your placement cell into a data-driven powerhouse.",
    icon: Building2,
    color: "from-violet-50 to-purple-50",
    iconColor: "text-violet-600",
    iconBg: "bg-violet-100",
    features: [
      { icon: BarChart3, label: "Placement Dashboard" },
      { icon: TrendingUp, label: "Analytics & Reports" },
      { icon: UserCheck, label: "Recruiter Tools" },
      { icon: Award, label: "Student Rankings" },
    ],
  },
  {
    title: "For Businesses",
    description:
      "Find, train, and assess talent with modern AI-powered tools.",
    icon: Briefcase,
    color: "from-amber-50 to-orange-50",
    iconColor: "text-amber-600",
    iconBg: "bg-amber-100",
    features: [
      { icon: BookOpen, label: "Training Platform" },
      { icon: Users, label: "Hiring Suite" },
      { icon: ClipboardCheck, label: "Assessments" },
      { icon: BarChart3, label: "Workforce Analytics" },
    ],
  },
];

export function ProductsSection() {
  return (
    <SectionWrapper className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
          <p className="text-[13px] font-semibold text-neutral-400 uppercase tracking-widest mb-3">
            Products
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-neutral-900 tracking-tight mb-4">
            One platform,{" "}
            <span className="text-neutral-400">every stakeholder</span>
          </h2>
          <p className="text-[16px] text-neutral-500 leading-relaxed">
            Purpose-built tools for every part of the education ecosystem.
            Modular, powerful, and designed to work together.
          </p>
        </div>

        {/* Product Cards */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6" staggerDelay={0.12}>
          {products.map((product) => (
            <StaggerItem key={product.title}>
              <div className="group relative rounded-2xl border border-neutral-200/80 bg-white p-8 hover:shadow-xl hover:shadow-neutral-900/[0.04] hover:border-neutral-300/80 transition-all duration-500">
                {/* Subtle gradient background on hover */}
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${product.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                <div className="relative">
                  <div className="flex items-start justify-between mb-6">
                    <div
                      className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl ${product.iconBg} transition-transform duration-300 group-hover:scale-110`}
                    >
                      <product.icon className={`w-5 h-5 ${product.iconColor}`} />
                    </div>
                    <Link
                      href="/products"
                      className="opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-1 group-hover:translate-x-0"
                    >
                      <ArrowRight className="w-5 h-5 text-neutral-400" />
                    </Link>
                  </div>

                  <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                    {product.title}
                  </h3>
                  <p className="text-[14px] text-neutral-500 leading-relaxed mb-6">
                    {product.description}
                  </p>

                  <div className="grid grid-cols-2 gap-3">
                    {product.features.map((feature) => (
                      <div
                        key={feature.label}
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-neutral-50 group-hover:bg-white/80 transition-colors duration-300"
                      >
                        <feature.icon className="w-4 h-4 text-neutral-400 flex-shrink-0" />
                        <span className="text-[13px] font-medium text-neutral-600">
                          {feature.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </SectionWrapper>
  );
}
